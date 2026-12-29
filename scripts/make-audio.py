"""Records every text the game says that has no recording yet, and removes unused ones.

Run with: npm run make:audio   (needs ffmpeg and the voice tools in .tts, see README)
Add `-- --all` to record everything again, for example after changing PACE or SOFTEN.
"""
import io, json, subprocess, sys, wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from piper_tts import PiperVoice, SynthesisConfig

OUT = Path('public/audio')
# Quieter, faded at both edges, with silence around it, so that words don't start or stop abruptly.
PACE = 1.25  # 1 is the voice's natural pace; higher is slower
SOFTEN = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,volume=-4dB,afade=t=in:d=0.03,areverse,afade=t=in:d=0.08,areverse,adelay=180:all=1,apad=pad_dur=0.35,asetpts=N/SR/TB'
wanted = json.load(sys.stdin)
OUT.mkdir(parents=True, exist_ok=True)
unused = [f for f in OUT.glob('*.mp3') if f.stem not in wanted]
for f in unused:
    f.unlink()
missing = {n: t for n, t in wanted.items() if '--all' in sys.argv or not (OUT / f'{n}.mp3').exists()}
voice = PiperVoice.load('.tts/voice/tugao.onnx') if missing else None

def record(entry):
    name, text = entry
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as w:
        voice.synthesize_wav(text, w, syn_config=SynthesisConfig(length_scale=PACE))
    part = OUT / f'{name}.part'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '-', '-af', SOFTEN, '-ac', '1', '-b:a', '40k', '-f', 'mp3', part], input=buf.getvalue(), check=True)
    part.rename(OUT / f'{name}.mp3')

with ThreadPoolExecutor(3) as pool:
    list(pool.map(record, missing.items()))
size = sum(f.stat().st_size for f in OUT.glob('*.mp3'))
print(f'{len(missing)} recorded, {len(unused)} removed, {len(wanted)} in total, {size / 1e6:.1f} MB')
