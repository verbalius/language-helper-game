"""What every generated clip gets, whichever program spoke it."""
import subprocess

import numpy as np

LOUDNESS = 0.126
LIMIT = 'alimiter=limit=0.8:level=false:attack=2:release=40'  # holds down single loud peaks
BEFORE, AFTER = 0.45, 0.55  # seconds of silence around each clip
SILENT = 9  # the fault of a take with no speech in it


def loudness(audio, rate):
    """The level of every 10 ms, from 0 to 1 for the loudest."""
    size = round(rate * 0.01)
    level = np.sqrt((audio[: len(audio) // size * size].reshape(-1, size) ** 2).mean(1))
    return level / level.max()


def fault(audio, rate, text):
    """How wrong a take looks: cut at an end, or far too short or long for its text. 0 is fine."""
    if audio.size < rate * 0.05 or np.abs(audio).max() < 0.05:
        return SILENT
    level = loudness(audio, rate)
    heard = np.flatnonzero(level > 0.03)
    seconds = (heard[-1] - heard[0] + 1) / 100
    letters = sum(c.isalpha() for c in text)
    least, most = 0.12 + letters * 0.04, 0.7 + letters * 0.14
    cut = max(level[:2].max(), level[-2:].max())
    return max(0, least - seconds) + max(0, seconds - most) + (cut if cut > 0.1 else 0)


def finish(audio, rate):
    """Evens out the loudness and adds silence around the speech."""
    level = loudness(audio, rate)
    size = round(rate * 0.01)
    speech = np.repeat(level > 0.06, size)
    audio = audio * LOUDNESS / np.sqrt((audio[: len(speech)][speech] ** 2).mean())
    return np.concatenate([np.zeros(round(BEFORE * rate)), audio, np.zeros(round(AFTER * rate))])


def save(audio, rate, path):
    """Writes one finished clip. A half-written file never gets the final name."""
    part = path.with_suffix('.part')
    sound = finish(audio, rate).astype('<f4').tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', '-', '-af', LIMIT, '-c:a', 'libopus', '-b:a', '24k', '-f', 'webm', part], input=sound, check=True)
    part.rename(path)
