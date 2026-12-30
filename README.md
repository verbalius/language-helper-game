# Português e українська на щодень

Two free browser games that share one engine:

- **[Португальська на щодень](https://verbalius.github.io/ua-pt/)** teaches European Portuguese to Ukrainian speakers.
- **Ucraniano para o dia a dia** teaches Ukrainian to Portuguese speakers, starting with the alphabet. It is published in the folder `uk/` of the same site.

Each has 500 words in 25 blocks, grammar, phrases, sayings, slang, and ten phone calls with a bad line. They work offline, need no account, and keep progress in the browser. Progress can also be saved to Google Drive or, on iPhone and iPad, to iCloud Drive.

## Run and check

| Portuguese | Ukrainian | What it does |
|---|---|---|
| `npm run dev:pt` | `npm run dev:uk` | Opens the app while you work on it |
| `npm run check:content:pt` | `npm run check:content:uk` | Finds missing, repeated or wrong-language content |
| `npm run make:audio:pt` | `npm run make:audio:uk` | Generates missing sound |

For both at once: `npm test` (unit tests), `npm run e2e` (plays the apps in a browser, needs Chrome Beta) and `npm run build`.

## Where things are

- `src/courses/pt`, `src/courses/uk`: words, grammar, conversations, calls, verbs and interface texts of each app. Edit these to change what is taught.
- `public-pt`, `public-uk`: sound and icons of each app.
- `src/content`: what a course consists of.
- `src/core`: rules without any screen: answers, review schedule, phone line, merging progress.
- `src/speech`, `src/storage`: sound and saving.
- `src/ui`: screens and components.

The code asks for `#course`, which is the Portuguese course unless the condition `uk` is set. See `imports` in `package.json` and `APPS` in `vite.config.ts`.

## Sound

After changing a text, generate its sound again. Both scripts need `ffmpeg`.

| App | Voices | Set up in | Licence |
|---|---|---|---|
| Portuguese | F07 (woman) and M02 (man) from [tiny-voca PT-PT](https://huggingface.co/joserui/tiny-voca-pt-pt) 2.1.1 | `.tts/voca`: its code in `code`, a Python environment in `venv`, and `tiny-voca-pt-pt-2.1.1.pt` | Apache-2.0 |
| Portuguese, some phone calls | tugão from [Piper](https://huggingface.co/rhasspy/piper-voices/tree/main/pt/pt_PT); [voice3](https://huggingface.co/TigreGotico/pipertts_pt-PT_voice3) and [voice4](https://huggingface.co/TigreGotico/pipertts_pt-PT_voice4) from TigreGotico | `.tts/venv` (Python environment with [Piper](https://github.com/OHF-Voice/piper1-gpl)) and `.tts/voice` (`tugao.onnx`, `voice3.onnx`, `voice4.onnx`, each with its `.onnx.json`) | tugão CC0, the others CC BY-NC 4.0 |
| Ukrainian | A woman's and a man's voice made up by [OmniVoice](https://huggingface.co/k2-fsa/OmniVoice), kept in `scripts/voices/` | `.tts/omni` (Python environment) and `.tts/hf` (model) | CC BY-NC 4.0 |

OmniVoice, voice3 and voice4 are for **non-commercial use only**, so both apps must stay free and without ads.

`scripts/cast.ts` shares the words out evenly between the voices and names one voice for each phone call. To have a clip made again, delete it and run the command. When clips that are already published change, also raise the number in `src/speech/cache.ts`.

### Donated voices

`public-pt/donate-voice.html` lets visitors record 30 sentences in their native language, scores how well a voice could be copied from them, and lets them download the takes as a zip (WAV files, `metadata.csv` in LJSpeech format, `piper.csv`, and their consent), which they put in the project's Google Drive folder themselves. Both apps link to it from the settings. Opened straight from the disk, it offers about 300 sentences, for training a voice from scratch, and takes your own.

### Recording your own voice

`npm run recorder` opens a recording page for the Portuguese texts at http://localhost:5190. It runs only on your computer and is not part of the built apps.

- Full-quality takes are saved in `recordings/`, with their texts in `recordings/metadata.csv`. Git ignores this folder, so back it up yourself. A replaced take moves to `recordings/replaced/`.
- Each saved take also replaces the generated clip in `public-pt/audio/`. `npm run make:audio:pt` never overwrites a personal recording.

## Google Drive

The Drive button uses the client ID in `.env.production`, which belongs to the Google Cloud project `ua-pt` and works only on `https://verbalius.github.io`. A client ID is not a secret. To run the site at another address, make your own:

1. In the [Google Cloud console](https://console.cloud.google.com/), create a project and turn on the Google Drive API.
2. Set up the consent screen for external users with the scope `drive.appdata`, and publish it.
3. Create an OAuth client ID of the type "Web application" with your site as the JavaScript origin, and put it in `.env.production`.

The app can only see its own hidden file, never anything else in the Drive.

Every push to `main` is tested and published to GitHub Pages.
