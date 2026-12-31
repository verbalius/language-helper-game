"""What every generated clip gets, whichever program spoke it."""
import subprocess

import numpy as np

LOUDNESS = 0.126
LIMIT = 'alimiter=limit=0.8:level=false:attack=2:release=40'  # holds down single loud peaks
BEFORE, AFTER = 0.45, 1.05  # seconds of silence around each clip. The end is long because some headphones and speakers switch off early
SILENT = 9  # the fault of a take with no speech in it


def loudness(audio, rate):
    """The level of every 10 ms, from 0 to 1 for the loudest."""
    size = round(rate * 0.01)
    level = np.sqrt((audio[: len(audio) // size * size].reshape(-1, size) ** 2).mean(1))
    return level / level.max()


def from_first_word(audio, rate):
    """Cuts what comes before the speech: hiss, or a knock copied from the voice sample.

    A short sound is a knock when it is much quieter than the speech and a pause follows it.
    "Yes," before a pause is about as loud as the rest, so it stays.
    """
    level = loudness(audio, rate)
    heard = np.flatnonzero(level > 0.03)
    if not len(heard):
        return audio
    while True:
        breaks = np.flatnonzero(np.diff(heard) >= 8)
        if not len(breaks) or heard[breaks[0]] - heard[0] > 30 or level[heard[0]:heard[breaks[0]] + 1].max() > 0.25:
            break
        heard = heard[breaks[0] + 1:]
    return audio[max(0, heard[0] - 4) * round(rate * 0.01):]


def stutters(level, text):
    """Whether a take says a bit of the first word, stops and starts again: "ca… café"."""
    heard = np.flatnonzero(level > 0.04)
    breaks = np.flatnonzero(np.diff(heard) >= 16)
    # A pause after "Yes," belongs there.
    return len(breaks) > 0 and heard[breaks[0]] - heard[0] < 22 and text.split()[0][-1].isalpha()


def hiss(audio, rate):
    """Seconds of faint sound running straight into the first word. "Хто" has about 0.1 of its own."""
    size = round(rate * 0.01)
    level = 20 * np.log10(np.sqrt((audio[: len(audio) // size * size].reshape(-1, size) ** 2).mean(1)) + 1e-6)
    level -= np.percentile(level, 95)
    return (np.argmax(level > -20) - np.argmax(level > -42)) / 100


def fault(audio, rate, text):
    """How wrong a take looks: cut at an end, a stutter or a hiss at the start, or far too short or long for its text. 0 is fine."""
    if audio.size < rate * 0.05 or np.abs(audio).max() < 0.05:
        return SILENT
    level = loudness(audio, rate)
    heard = np.flatnonzero(level > 0.03)
    seconds = (heard[-1] - heard[0] + 1) / 100
    letters = sum(c.isalpha() for c in text)
    least, most = 0.12 + letters * 0.04, 0.7 + letters * 0.14
    cut = max(level[:2].max(), 2 * level[-2:].max())  # an end cut off is heard sooner than a start
    return max(0, least - seconds) + max(0, seconds - most) + (cut if cut > 0.1 else 0) + (1 if stutters(level, text) else 0) + (0.3 + hiss(audio, rate) if hiss(audio, rate) > 0.14 else 0)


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
