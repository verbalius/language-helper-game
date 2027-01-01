# Português, українська and English for every day

Three free browser games that share one engine, for speakers of Ukrainian, Portuguese and English:

- **[Португальська на щодень](https://learn2speak.levops.link/)** teaches European Portuguese, explained in Ukrainian or English.
- **Ucraniano para o dia a dia** teaches Ukrainian, starting with the alphabet, explained in Portuguese or English. It is published in the folder `uk/` of the same site.
- **English for every day** teaches British English, explained in Ukrainian or Portuguese. It is published in the folder `en/`.

Each has 500 words in 25 blocks, grammar, phrases, sayings, slang, and 13 kinds of phone call with a bad line. Each call has two scripts that take turns, and a harder level in which learners write their own replies. The app works without a connection and cannot judge free text, so it shows a sample reply and learners decide whether theirs fits. Beside the blocks there are lessons on changing words by person and tense, and a trainer that asks for random verb forms. They work offline, need no account, and keep progress in the browser. Progress can also be saved to Google Drive or, on iPhone and iPad, to iCloud Drive. After a block, learners can put a daily reminder into their own calendar; no server is involved.

## Run and check

| Portuguese | Ukrainian | English | What it does |
|---|---|---|---|
| `npm run dev:pt` | `npm run dev:uk` | `npm run dev:en` | Opens the app while you work on it |
| `npm run check:content:pt` | `npm run check:content:uk` | `npm run check:content:en` | Finds missing, repeated or wrong-language content |
| `npm run make:audio:pt` | `npm run make:audio:uk` | `npm run make:audio:en` | Generates missing sound |

For all at once: `npm test` (unit tests), `npm run e2e` (plays the apps in a browser, needs Chrome Beta) and `npm run build`.

## Where things are

- `src/courses/pt`, `src/courses/uk`, `src/courses/en`: words, grammar, conversations, calls, verbs and interface texts of each app. Edit these to change what is taught. `extras.ts` holds the lessons beside the blocks, explained in both languages. The files are explained in the course's first language; `natives/` holds the same explanations in the second one, in the same order.
- `public-pt`, `public-uk`, `public-en`: sound and icons of each app.
- `src/content`: what a course consists of.
- `src/core`: rules without any screen: answers, review schedule, phone line, merging progress.
- `src/speech`, `src/storage`: sound and saving.
- `src/ui`: screens and components.

The code asks for `#course`, which is the Portuguese course unless the condition `uk` or `en` is set. The learner's own language comes from `?native=` in the address and is then remembered (`src/content/native.ts`). See `imports` in `package.json` and `APPS` in `vite.config.ts`.

## Sound

After changing a text, generate its sound again. All scripts need `ffmpeg`.

| App | Voices | Set up in | Licence |
|---|---|---|---|
| Portuguese, words, conversations and the man in most phone calls | [Pokka](https://huggingface.co/bgub/pokka) with the accent `pt-PT`, copying two donated voices from `voices/donated-pt.wav` (woman) and `voices/donated-pt-man.wav` (man), which Git ignores | `.tts/pokka` (Python environment with `pokka-tts`) and `.tts/hf` (model) | Apache-2.0 |
| Portuguese, some phone calls | F07 (woman) from [tiny-voca PT-PT](https://huggingface.co/joserui/tiny-voca-pt-pt) 2.1.1 | `.tts/voca`: its code in `code`, a Python environment in `venv`, and `tiny-voca-pt-pt-2.1.1.pt` | Apache-2.0 |
| Portuguese, other phone calls | tugão from [Piper](https://huggingface.co/rhasspy/piper-voices/tree/main/pt/pt_PT); [voice3](https://huggingface.co/TigreGotico/pipertts_pt-PT_voice3) and [voice4](https://huggingface.co/TigreGotico/pipertts_pt-PT_voice4) from TigreGotico | `.tts/venv` (Python environment with [Piper](https://github.com/OHF-Voice/piper1-gpl)) and `.tts/voice` (`tugao.onnx`, `voice3.onnx`, `voice4.onnx`, each with its `.onnx.json`) | tugão CC0, the others CC BY-NC 4.0 |
| Ukrainian | Pokka, copying two donated voices from `voices/donated-uk.wav` (woman) and `voices/donated-uk-man.wav` (man), which Git ignores | As for Portuguese | Apache-2.0 |
| English | Pokka with the accent `en-GB`: its own voices `en-gb-f` (CSTR VCTK Corpus) and `en-gb-m2` (Stuart Bell) | As for Portuguese | Apache-2.0; `en-gb-f` CC BY 4.0, `en-gb-m2` CC0 |

Pokka's own Portuguese voice is Brazilian, and stays so with the accent set to Portugal. Its accent follows the voice, so only copy European Portuguese voices.

`make-audio-omni.py` and `make-audio-reverb.py` made earlier versions with OmniVoice and Reverb-TTS, and are kept for comparing.

`npm run progress` opens a page at http://localhost:5191 that shows how far the recordings are and plays the latest ones.

voice3 and voice4 are for **non-commercial use only**, so all the apps must stay free and without ads.

A voice sample must start with the first word and have no key presses, breaths or hiss between its sentences: Pokka copies them into the clips. `scripts/sound.py` trims such noises and rejects takes where they remain.

`scripts/cast.ts` shares the words out evenly between the voices and names one voice for each phone call. To have a clip made again, delete it and run the command. When clips that are already published change, also raise the number in `src/speech/cache.ts`.

### Donated voices

`public-pt/donate-voice.html` lets visitors record 30 sentences in their native language, scores how well a voice could be copied from them, and lets them download the takes as a zip (WAV files, `metadata.csv` in LJSpeech format, `piper.csv`, and their consent), which they put in the project's Google Drive folder themselves. The apps link to it from the settings, except in English. Opened straight from the disk, it offers about 300 sentences, for training a voice from scratch, and takes your own.

### Recording your own voice

`npm run recorder` opens a recording page for the Portuguese texts at http://localhost:5190. It runs only on your computer and is not part of the built apps.

- Full-quality takes are saved in `recordings/`, with their texts in `recordings/metadata.csv`. Git ignores this folder, so back it up yourself. A replaced take moves to `recordings/replaced/`.
- Each saved take also replaces the generated clip in `public-pt/audio/`. `npm run make:audio:pt` never overwrites a personal recording.

## Practising with AI

Learners can add their own Claude, OpenAI or Gemini key and talk freely in every call and block. The browser asks the service directly; there is no server. The key lives in the browser's `localStorage` under `ai-practice`, apart from the progress, so it is in no backup. Models, prices and request formats are in `src/ai/providers.ts`; the instructions for the model are in `src/ai/talk.ts`. The tests imitate the services and need no key.

## Google Drive

The Drive button uses the client ID in `.env.production`, which belongs to the owner's Google Cloud project and works only on `https://learn2speak.levops.link`, `https://verbalius.github.io` and `https://language-helper-clp.pages.dev`. A client ID is not a secret. To run the site at another address, make your own:

1. In the [Google Cloud console](https://console.cloud.google.com/), create a project and turn on the Google Drive API.
2. Set up the consent screen for external users with the scope `drive.appdata`, and publish it.
3. Create an OAuth client ID of the type "Web application" with your site as the JavaScript origin, and put it in `.env.production`.

The app can only see its own hidden file, never anything else in the Drive.

The site is built locally with `npm run build`, and the contents of `dist/` are pushed to the branch `gh-pages`, which GitHub Pages serves at [learn2speak.levops.link](https://learn2speak.levops.link). The file `CNAME` in that branch holds the domain and must stay there. Run the tests and checks first. The workflow in `.github/workflows/pages.yml` can do the same on GitHub: set the Pages source to "GitHub Actions" and start it by hand.

The same site is also on [Cloudflare Pages](https://language-helper-clp.pages.dev). That is the old address: it leads learners to the new one, see [docs/moving.md](docs/moving.md). Copy the files from `scripts/cloudflare/` into the uploaded folder: they let iPhones ask for sound in parts and give missing files a proper 404.

## Licence

The code, the lessons and the recordings are free for any **non-commercial** purpose under the [PolyForm Noncommercial License 1.0.0](LICENSE.md). Nobody may sell them or make money from them. The voices, voice models, fonts and libraries of others keep their own licences; those of the voices are in the table under [Sound](#sound), and the fonts Literata and Onest are under the SIL Open Font License.
