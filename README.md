# Португальська на щодень

A browser game that teaches Ukrainian speakers European Portuguese: 500 words in 25 blocks, verb tenses, phrases, sayings, slang, and phone calls with a bad line. Explanations are in Ukrainian. It works offline, needs no account, and keeps progress in the browser.

## Run it

```bash
npm install
npm run dev
```

## Check it

| Command | What it does |
|---|---|
| `npm test` | Unit tests |
| `npm run check:content -- --complete` | Finds missing, repeated or Brazilian content |
| `npm run e2e` | Plays the game in a browser (needs Chrome Beta) |
| `npm run export:csv` | Writes `content-review.csv` for a native speaker to check |

## Where things are

- `src/content`: words, grammar, conversations, calls and verbs. Edit these to change what is taught.
- `src/core`: rules without any screen: answers, conjugation, review schedule, phone line.
- `src/speech`, `src/storage`: sound and saving.
- `src/ui`: screens and components.

After changing a Portuguese text, run `npm run make:audio`. It needs `ffmpeg` and a Python environment in `.tts/` with [Piper](https://github.com/OHF-Voice/piper1-gpl) and its `pt_PT` voice "tugão".

Every push to `main` is tested and published to GitHub Pages.
