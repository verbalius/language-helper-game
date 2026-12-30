"""Generates every text that Reverb-TTS says in an app and that has no recording yet, and removes unused ones.

Run with: npm run make:audio:en, or make:audio:pt for a part of the Portuguese ones   (needs ffmpeg and Reverb-TTS in .tts/drama, see README)
Add `-- --all` to generate everything again. It can be stopped and started again at any time.
"""
import json, os, sys, time, warnings
from pathlib import Path

os.environ.setdefault('HF_HOME', str(Path('.tts/hf').resolve()))
os.environ.setdefault('HF_HUB_OFFLINE', '1')
warnings.filterwarnings('ignore')

import numpy as np
from mlx_audio.tts.utils import load

from sound import SILENT, fault, save

LANGUAGE = sys.argv[1]
OUT = Path(f'public-{LANGUAGE}/audio')
# Reverb-TTS copies a voice. OmniVoice made up the English two. The Portuguese one was donated: the
# recording stays out of Git, only the clips are published. The words must match the sound exactly.
ENGLISH = 'Good morning! My brother works at a bakery by the river, and every Thursday he brings us fresh bread.'
# A pace below 1 is slower. The donated voice takes its time, so it needs more.
VOICES = {'reverb-en': {'file': 'scripts/voices/en.wav', 'words': ENGLISH, 'pace': 0.9}, 'reverb-en-man': {'file': 'scripts/voices/en-man.wav', 'words': ENGLISH, 'pace': 0.9},
          'reverb-pt': {'file': 'voices/donated-pt.wav', 'words': 'Já tens o bilhete? Então boa viagem! Não há pão, portanto vou à loja. Era possível mudar a consulta?', 'pace': 1.3}}
TAKES = 6  # at most, for each text; the best one is kept


def plain(text):
    """After a curly apostrophe the model says the next letter by its name: "it, ess"."""
    return text.replace('’', "'")


wanted = json.load(sys.stdin)
OUT.mkdir(parents=True, exist_ok=True)
for f in OUT.glob('*.webm'):
    if f.stem not in wanted:
        f.unlink()
personal = {f.stem for f in Path('recordings').glob('*.wav')} if LANGUAGE == 'pt' else set()
missing = [(n, w) for n, w in wanted.items() if w['voice'] in VOICES and n not in personal and ('--all' in sys.argv or not (OUT / f'{n}.webm').exists())]
if missing:
    model = load('nativ-community/Reverb-TTS-bf16')
started = time.time()
doubtful, failed = [], []
for i, (name, w) in enumerate(missing, 1):
    best, voice = None, VOICES[w['voice']]
    for _ in range(TAKES):
        take = next(model.generate(text=plain(w['text']), ref_audio=voice['file'], ref_text=voice['words'], lang_code=LANGUAGE, speed=voice['pace'], ref_audio_max_duration_s=20))
        audio = np.array(take.audio).squeeze().astype('float32')
        wrong = fault(audio, take.sample_rate, w['text'])
        if best is None or wrong < best[0]:
            best = wrong, audio
        if not wrong:
            break
    wrong, audio = best
    if wrong == SILENT:
        failed.append(w['text'])
        continue
    save(audio, take.sample_rate, OUT / f'{name}.webm')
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
