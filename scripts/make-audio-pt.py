"""Generates every Portuguese text the game says that has no recording yet, and removes unused ones.

Run with: npm run make:audio:pt   (needs ffmpeg and tiny-voca PT-PT in .tts/voca, see README)
To have a clip made again, delete it first. Phone calls with other voices are left to make-audio-piper.py.
Texts with a personal recording in recordings/ are left alone.
"""
import json, os, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

os.environ['TINY_VOCA_FRONTEND'] = 'pt'

import torch
from tiny_voca.infer import load_model, speak_text

from sound import fault, save

OUT = Path('public-pt/audio')
MODEL = '.tts/voca/tiny-voca-pt-pt-2.1.1.pt'
PACE = 0.85  # below 1 is slower
TAKES = 6  # at most, for each text


def make(name, text, voice):
    """Keeps the first faultless take, or else the best one."""
    best = None
    for seed in range(TAKES):
        with torch.inference_mode():
            audio = speak_text(model, text, voice, speed=PACE, seed=seed)[0].numpy()
        wrong = fault(audio, model.config.sample_rate, text)
        if best is None or wrong < best[0]:
            best = wrong, audio
        if not wrong:
            break
    save(best[1], model.config.sample_rate, OUT / f'{name}.webm')
    return best[0], text, name


torch.set_num_threads(1)
model = load_model(MODEL)
wanted = json.load(sys.stdin)
OUT.mkdir(parents=True, exist_ok=True)
unused = [f for f in OUT.glob('*.webm') if f.stem not in wanted]
for f in unused:
    f.unlink()
personal = {f.stem for f in Path('recordings').glob('*.wav')}
missing = {n: w for n, w in wanted.items() if w['voice'] in model.config.speakers and n not in personal and not (OUT / f'{n}.webm').exists()}
with ThreadPoolExecutor(6) as pool:
    made = list(pool.map(lambda n: make(n, missing[n]['text'], missing[n]['voice']), missing))
for wrong, text, name in sorted(made, reverse=True):
    if wrong:
        print(f'listen to this one ({wrong:.2f}): {text} ({wanted[name]["voice"]}, {name})')
size = sum(f.stat().st_size for f in OUT.glob('*.webm'))
print(f'{len(missing)} generated, {len(unused)} removed, {len(wanted)} in total, {size / 1e6:.1f} MB')
