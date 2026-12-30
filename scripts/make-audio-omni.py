"""Generates every text that OmniVoice says in an app and that has no recording yet, and removes unused ones.

Run with: npm run make:audio:uk or make:audio:pt   (needs ffmpeg and OmniVoice in .tts/omni, see README)
The language is the first argument. Add `-- --all` to generate everything again. It can be stopped and started again at any time.
"""
import json, os, sys, time, unicodedata, warnings
from pathlib import Path

os.environ.setdefault('HF_HOME', str(Path('.tts/hf').resolve()))
os.environ.setdefault('HF_HUB_OFFLINE', '1')
warnings.filterwarnings('ignore')

import numpy as np
import soundfile
import torch
from omnivoice import OmniVoice

from sound import SILENT, fault, save

LANGUAGE = sys.argv[1]
OUT = Path(f'public-{LANGUAGE}/audio')
# OmniVoice picks a new voice every time unless it is given one to copy. It made up all but omni-pt itself.
# omni-pt is a voice someone donated: the recording stays out of Git, only the clips are published.
# The words must match the sound exactly.
WORDS = 'Добрий ранок! Сьогодні неділя, і ми з Женею йдемо на пляж.'
VOICES = {'omni': {'file': 'scripts/voices/uk.wav', 'words': WORDS}, 'omni-man': {'file': 'scripts/voices/uk-man.wav', 'words': WORDS},
          'omni-pt': {'file': 'voices/donated-pt.wav', 'words': 'Já tens o bilhete? Então boa viagem! Não há pão, portanto vou à loja. Era possível mudar a consulta?'}}
PACE = 0.9  # below 1 is slower
STEPS = 16
BATCH = 8
TAKES = 4  # at most, for each text
SILENT_TAKES = 24  # some short words come out silent many times in a row
RATE = 24000


def plain(text):
    """OmniVoice reads ordinary spelling, without stress marks."""
    return unicodedata.normalize('NFC', text.replace('\u0301', ''))


def retry(text):
    """A full stop makes OmniVoice more likely to say a short word aloud."""
    return text if text[-1] in '.!?…' else text + '.'


def reference(model, voice):
    audio, rate = soundfile.read(voice['file'], dtype='float32')
    return model.create_voice_clone_prompt(ref_audio=(torch.tensor(audio)[None], rate), ref_text=voice['words'])


wanted = json.load(sys.stdin)
OUT.mkdir(parents=True, exist_ok=True)
for f in OUT.glob('*.webm'):
    if f.stem not in wanted:
        f.unlink()
personal = {f.stem for f in Path('recordings').glob('*.wav')} if LANGUAGE == 'pt' else set()
missing = [(n, w) for n, w in wanted.items() if w['voice'] in VOICES and n not in personal and ('--all' in sys.argv or not (OUT / f'{n}.webm').exists())]
# Texts of similar length are quickest together.
missing.sort(key=lambda m: (m[1]['voice'], len(m[1]['text'])))
if missing:
    model = OmniVoice.from_pretrained('k2-fsa/OmniVoice', device_map='mps', dtype=torch.float16)
    references = {v: reference(model, VOICES[v]) for v in {w['voice'] for _, w in missing}}
started = time.time()
doubtful, failed = [], []
best, takes = {}, {}
queue = missing
done = 0
while queue:
    voice = queue[0][1]['voice']
    batch = [m for m in queue[:BATCH] if m[1]['voice'] == voice]
    queue = queue[len(batch) :]
    texts = [retry(plain(w['text'])) if n in takes else plain(w['text']) for n, w in batch]
    spoken = model.generate(text=texts, language=[LANGUAGE] * len(texts), voice_clone_prompt=references[voice], speed=PACE, num_step=STEPS)
    again = []
    for (name, w), text, audio in zip(batch, texts, spoken):
        audio = np.asarray(audio).squeeze().astype('float32')
        wrong = fault(audio, RATE, text)
        takes[name] = takes.get(name, 0) + 1
        if name not in best or wrong < best[name][0]:
            best[name] = wrong, audio
        if wrong and takes[name] < (SILENT_TAKES if best[name][0] == SILENT else TAKES):
            again.append((name, w))
            continue
        wrong, audio = best.pop(name)
        if wrong == SILENT:
            failed.append(w['text'])
            continue
        save(audio, RATE, OUT / f'{name}.webm')
        done += 1
        if wrong:
            doubtful.append((wrong, w['text'], name))
    queue = queue + again
    if done // 80 != (done - len(batch) + len(again)) // 80:
        print(f'{done} of {len(missing)}, {(time.time() - started) / 60:.0f} min', flush=True)
for wrong, text, name in sorted(doubtful, reverse=True):
    print(f'listen to this one ({wrong:.2f}): {text} ({name})')
size = sum(f.stat().st_size for f in OUT.glob('*.webm'))
print(f'{len(missing)} generated, {len(wanted)} in total, {size / 1e6:.1f} MB')
if failed:
    sys.exit('No speech came out for these, run it again:\n' + '\n'.join(failed))
