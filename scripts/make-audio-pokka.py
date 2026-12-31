"""Generates every text that Pokka says in an app and that has no recording yet, and removes unused ones.

Run with: npm run make:audio:pt, make:audio:uk or make:audio:en   (needs ffmpeg and Pokka in .tts/pokka, see README)
Add `-- --all` to generate everything again. It can be stopped and started again at any time.
"""
import json, os, re, sys, time, unicodedata
from pathlib import Path

os.environ.setdefault('HF_HOME', str(Path('.tts/hf').resolve()))
os.environ.setdefault('HF_HUB_OFFLINE', '1')

import numpy as np
from pokka import PokkaTTS

from sound import SILENT, fault, from_first_word, save

LANGUAGE = sys.argv[1]
OUT = Path(f'public-{LANGUAGE}/audio')
# Built-in voices by name, or a recording to copy. Pokka's own Portuguese voice is Brazilian and stays so
# even with the accent set to Portugal, so both Portuguese voices are copies of donated European ones.
# Both Ukrainian voices were donated too. Those recordings stay out of Git, only the clips are published.
VOICES = {'pokka-en': 'en-gb-f', 'pokka-en-man': 'en-gb-m2', 'pokka-uk': 'voices/donated-uk.wav', 'pokka-uk-man': 'voices/donated-uk-man.wav',
          'pokka-pt': 'voices/donated-pt.wav', 'pokka-pt-man': 'voices/donated-pt-man.wav'}
ACCENT = {'en': 'en-GB', 'pt': 'pt-PT', 'uk': None}[LANGUAGE]
# Written for the voice the way it sounds, where it reads the spelling wrongly: this x is "sh", not "ks" or "s".
SOUNDS = {'pt': {r'\bfixe\b': 'fiche', r'\bFixe\b': 'Fiche'}}.get(LANGUAGE, {})
TAKES = 24  # at most, for each text; the best one is kept. Most need only one or two


def spoken(text):
    """Pokka ignores Ukrainian stress marks. The dash keeps it from starting in the middle of a vowel."""
    text = unicodedata.normalize('NFC', text.replace('\u0301', '')) if LANGUAGE == 'uk' else text
    for written, said in SOUNDS.items():
        text = re.sub(written, said, text)
    return '— ' + text + ('' if text[-1] in '.!?…' else '.')


def soft_edges(audio, rate):
    """Fades in the first 8 ms and out the last 8 ms, so that a sudden start or end does not click."""
    fade = np.linspace(0, 1, round(rate * 0.008), dtype='float32')
    return np.concatenate([audio[:len(fade)] * fade, audio[len(fade):-len(fade)], audio[-len(fade):] * fade[::-1]])


wanted = json.load(sys.stdin)
OUT.mkdir(parents=True, exist_ok=True)
for f in OUT.glob('*.webm'):
    if f.stem not in wanted:
        f.unlink()
personal = {f.stem for f in Path('recordings').glob('*.wav')} if LANGUAGE == 'pt' else set()
missing = [(n, w) for n, w in wanted.items() if w['voice'] in VOICES and n not in personal and ('--all' in sys.argv or not (OUT / f'{n}.webm').exists())]
if missing:
    model = PokkaTTS.from_pretrained('bgub/pokka')
    voices = {v: model.encode_voice(f) if f.endswith('.wav') else f for v, f in VOICES.items() if any(w['voice'] == v for _, w in missing)}
started = time.time()
doubtful, failed = [], []
for i, (name, w) in enumerate(missing, 1):
    best = None
    for seed in range(470, 470 + TAKES):
        audio, _ = model.generate(spoken(w['text']), lang=LANGUAGE, variety=ACCENT, voice=voices[w['voice']], seed=seed)
        audio = from_first_word(audio, model.SAMPLE_RATE)
        wrong = fault(audio, model.SAMPLE_RATE, w['text'])
        if best is None or wrong < best[0]:
            best = wrong, audio
        if not wrong:
            break
    wrong, audio = best
    if wrong == SILENT:
        failed.append(w['text'])
        continue
    save(soft_edges(audio, model.SAMPLE_RATE), model.SAMPLE_RATE, OUT / f'{name}.webm')
    if wrong:
        doubtful.append((wrong, w['text'], name))
    if i % 100 == 0:
        print(f'{i} of {len(missing)}, {(time.time() - started) / 60:.0f} min', flush=True)
for wrong, text, name in sorted(doubtful, reverse=True):
    print(f'listen to this one ({wrong:.2f}): {text} ({name})')
size = sum(f.stat().st_size for f in OUT.glob('*.webm'))
print(f'{len(missing)} generated, {len(wanted)} in total, {size / 1e6:.1f} MB')
if failed:
    sys.exit('No speech came out for these, run it again:\n' + '\n'.join(failed))
