"""Generates the Portuguese phone calls that Piper voices speak, where a recording is missing.

Part of: npm run make:audio:pt   (needs ffmpeg and Piper in .tts/venv, see README)
To have a clip made again, delete it first. Texts with a personal recording in recordings/ are left alone.
"""
import json, re, shutil, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from piper_tts import PiperVoice, SynthesisConfig

from sound import loudness, save

OUT = Path('public-pt/audio')
PACE = SynthesisConfig(length_scale=1.25)  # 1 is a voice's natural pace; higher is slower
TAKES = 16  # at most, for each sentence
OPENING = (80, 150)  # ms, a fully spoken unstressed vowel at the start
ENDING = 60  # ms, the least the last sound may last
LATE = 25  # ms, how late the first sound may be heard
# Tugão stays silent during its first sound, so it gets a comma to be silent in.
PAUSE_FIRST = {'tugao': [',', ' ']}
MARGIN = 100, 250  # ms of the voice's own quiet kept around the speech
VOWELS = set('aeiouɐɔɛəɨʊɪ')
MARKS = set('.,!?:;… ˈˌ')


def field(tag, data):
    size = bytes([len(data)]) if len(data) < 128 else bytes([len(data) & 127 | 128, len(data) >> 7])
    return bytes([tag]) + size + data


def load(name, folder):
    """Loads a voice so that it also reports how long each sound lasts.

    Piper's own way needs the large `onnx` package. A model file is a protobuf message, so adding
    one more output to its graph only takes a few bytes at the end.
    """
    source = Path(f'.tts/voice/{name}.onnx')
    model = source.read_bytes()
    durations = re.search(rb'/[\w/.]*Ceil_output_0', model).group()
    copy = Path(folder) / source.name
    copy.write_bytes(model + field(0x3A, field(0x62, field(0x0A, durations))))
    shutil.copy(f'{source}.json', f'{copy}.json')
    return PiperVoice.load(copy)


def say(name, voice, sounds):
    """Says one sentence, again if needed, until its first and last sounds are complete and really heard."""
    best = None
    vowel = sounds[0] in VOWELS
    last = max(i for i, s in enumerate(sounds) if s not in MARKS)
    for take in range(TAKES):
        # Voices often clip an unstressed first vowel ("A conta", "O café"), so every other take doubles it.
        extra = take % 2 if vowel else 0
        lead = PAUSE_FIRST.get(name, [])
        spoken = lead + sounds[:1] * extra + sounds
        audio, samples = voice.phoneme_ids_to_audio(voice.phonemes_to_ids(spoken), PACE, include_alignments=True)
        # The ids are: start, blank, then each sound followed by a blank. This is when each of them ends, in ms.
        ends = np.cumsum(np.asarray(samples)) * 1000 / voice.config.sample_rate
        begins = lambda sound: ends[1 + 2 * sound]
        first, final = len(lead), len(lead) + extra + last
        opening = begins(first + 1 + extra) - begins(first)
        ending = begins(final + 1) - begins(final)
        heard = np.flatnonzero(loudness(audio, voice.config.sample_rate) > 0.01) * 10
        faults = max(0, heard[0] - begins(first) - LATE) + max(0, ENDING - ending)
        faults += max(0, begins(final) + ENDING / 2 - heard[-1])
        if vowel:
            faults += max(0, OPENING[0] - opening) + max(0, opening - OPENING[1])
        if best is None or faults < best[0]:
            at = lambda ms: max(0, round(ms * voice.config.sample_rate / 1000))
            # The voices sometimes leave noise further away from the speech.
            best = faults, soften(audio[at(begins(first) - MARGIN[0]) : at(begins(final + 1) + MARGIN[1])].copy(), at)
        if not faults:
            break
    return best


def soften(audio, at):
    """Fades the quiet around the speech."""
    before, after = at(MARGIN[0] * 0.7), at(MARGIN[1] * 0.6)
    audio[:before] *= np.linspace(0, 1, before)
    audio[-after:] *= np.linspace(1, 0, after)
    return audio


def make(name, text, who, voice):
    parts = [say(who, voice, sounds) for sounds in voice.phonemize(text)]
    rate = voice.config.sample_rate
    save(np.concatenate([audio for _, audio in parts]), rate, OUT / f'{name}.webm')
    return max(faults for faults, _ in parts), text, name


wanted = json.load(sys.stdin)
personal = {f.stem for f in Path('recordings').glob('*.wav')}
mine = {f.stem for f in Path('.tts/voice').glob('*.onnx')}
missing = {n: w for n, w in wanted.items() if w['voice'] in mine and n not in personal and not (OUT / f'{n}.webm').exists()}
with tempfile.TemporaryDirectory() as folder, ThreadPoolExecutor(4) as pool:
    voices = {v: load(v, folder) for v in sorted({w['voice'] for w in missing.values()})}
    made = list(pool.map(lambda n: make(n, missing[n]['text'], missing[n]['voice'], voices[missing[n]['voice']]), missing))
for faults, text, name in sorted(made, reverse=True):
    if faults > 25:
        print(f'listen to this one, {faults:.0f} ms off: {text} ({wanted[name]["voice"]}, {name})')
print(f'{len(missing)} generated with Piper')
