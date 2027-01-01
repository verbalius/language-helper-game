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

from sound import SILENT, fault, from_first_word, rise, save

LANGUAGE = sys.argv[1]
OUT = Path(f'public-{LANGUAGE}/audio')
# Built-in voices by name, or a recording to copy. Pokka's own Portuguese voice is Brazilian and stays so
# even with the accent set to Portugal, so both Portuguese voices are copies of donated European ones.
# Both Ukrainian voices were donated too. Those recordings stay out of Git, only the clips are published.
VOICES = {'pokka-en': 'en-gb-f', 'pokka-en-man': 'en-gb-m2', 'pokka-uk': 'voices/donated-uk.wav', 'pokka-uk-man': 'voices/donated-uk-man.wav',
          'pokka-pt': 'voices/donated-pt.wav', 'pokka-pt-man': 'voices/donated-pt-man.wav'}
# The same two voices asking: five of their own clips in which the pitch rises. A copy also takes over the melody of
# its sample, and the donated recordings hardly ask anything, so their questions sounded like statements.
ASKING = {'pokka-pt': 'voices/donated-pt-asking.wav', 'pokka-pt-man': 'voices/donated-pt-man-asking.wav'}
ACCENT = {'en': 'en-GB', 'pt': 'pt-PT', 'uk': None}[LANGUAGE]
# Written for the voice the way it sounds, where it reads the spelling wrongly: this x is "sh", not "ks" or "s".
SOUNDS = {'pt': {r'\bfixe\b': 'fiche', r'\bFixe\b': 'Fiche'}}.get(LANGUAGE, {})
# Questions that need a certain spelling and take: in the first the pitch rises at the end, the second has no extra sound.
CHOSEN = {('pokka-pt-man', 'Desculpe, pode repetir?'): ('Desculpe! Pode repetir?', 473), ('pokka-uk-man', 'В оди́н бік?'): ('В оди́н бік?', 493)}
WITHOUT_DASH = {'В оди́н бік?'}  # the dash makes the voice add a word here
TAKES, ASKED = 64, 96  # at most, for each text and each question that must rise; the best one is kept. Most need only one or two


def spoken(text):
    """Pokka ignores Ukrainian stress marks. The dash keeps it from starting in the middle of a vowel."""
    plain = text in WITHOUT_DASH
    text = unicodedata.normalize('NFC', text.replace('\u0301', '')) if LANGUAGE == 'uk' else text
    for written, said in SOUNDS.items():
        text = re.sub(written, said, text)
    return ('' if plain else '— ') + text + ('' if text[-1] in '.!?…' else '.')


def soft_edges(audio, rate):
    """Fades in the first 8 ms and out the last 8 ms, so that a sudden start or end does not click."""
    fade = np.linspace(0, 1, round(rate * 0.008), dtype='float32')
    return np.concatenate([audio[:len(fade)] * fade, audio[len(fade):-len(fade)], audio[-len(fade):] * fade[::-1]])


ASKING_WORDS = re.compile(r'\b(que|quê|quem|qual|quais|quando|quant[oa]s?|onde|aonde|como|porque|porquê|ou)\b')


def asks(text):
    """Whether this is a Portuguese yes/no question, which rises at the end. Questions with "onde" or "quando" fall."""
    return LANGUAGE == 'pt' and text.endswith('?') and not ASKING_WORDS.search(re.split(r'[.!?…]\s+', text)[-1].lower())


def flat(audio, rate):
    """Above 0 when a question ends like a statement. Always less than any other fault: clean and flat beats broken."""
    up, end = rise(audio, rate)
    return 0 if 3.5 <= up <= 14 and end >= 0 else min(0.09, 0.01 + max(0, 3.5 - up) * 0.005 + max(0, -end) * 0.005)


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
    asking = {v: model.encode_voice(ASKING[v]) for v in voices if v in ASKING}
started = time.time()
doubtful, failed, level = [], [], []
for i, (name, w) in enumerate(missing, 1):
    best = None
    text, *chosen = CHOSEN.get((w['voice'], w['text']), (w['text'],))
    question = asks(w['text']) and not chosen
    for seed in chosen or range(470, 470 + (ASKED if question else TAKES)):
        audio, _ = model.generate(spoken(text), lang=LANGUAGE, variety=ACCENT, voice=(asking if question else voices)[w['voice']], seed=seed)
        audio = from_first_word(audio, model.SAMPLE_RATE)
        wrong = fault(audio, model.SAMPLE_RATE, w['text'])
        wrong += flat(audio, model.SAMPLE_RATE) if question and wrong < SILENT else 0
        if best is None or wrong < best[0]:
            best = wrong, audio
        if not wrong:
            break
    wrong, audio = best
    if wrong == SILENT:
        failed.append(w['text'])
        continue
    save(soft_edges(audio, model.SAMPLE_RATE), model.SAMPLE_RATE, OUT / f'{name}.webm')
    if 0 < wrong < 0.1:
        level.append(f"{w['text']} ({name})")
    elif wrong:
        doubtful.append((wrong, w['text'], name))
    if i % 100 == 0:
        print(f'{i} of {len(missing)}, {(time.time() - started) / 60:.0f} min', flush=True)
for wrong, text, name in sorted(doubtful, reverse=True):
    print(f'listen to this one ({wrong:.2f}): {text} ({name})')
for line in level:
    print(f'this question does not rise: {line}')
size = sum(f.stat().st_size for f in OUT.glob('*.webm'))
print(f'{len(missing)} generated, {len(wanted)} in total, {size / 1e6:.1f} MB')
if failed:
    sys.exit('No speech came out for these, run it again:\n' + '\n'.join(failed))
