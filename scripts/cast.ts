import { BLOCKS, CALLS, COURSE } from '../src/content/index.ts'
import { audioName, callTexts, spokenTexts } from '../src/speech/audio.ts'

type Cast = {
  /** Share the words, phrases and sentences evenly. */
  words: string[]
  /** One voice for a whole phone call, chosen by ear. */
  calls: Record<string, string>
}
/**
 * F07 and M02 belong to tiny-voca (make-audio-pt.py), tugao, voice3 and voice4 to Piper
 * (make-audio-piper.py), and omni was made up by OmniVoice (make-audio-uk.py).
 */
const CASTS: Record<typeof COURSE.id, Cast> = {
  pt: {
    words: ['F07', 'M02'],
    calls: {
      courier: 'tugao',
      restaurant: 'voice4',
      day: 'F07',
      clinic: 'F07',
      plumber: 'tugao',
      flat: 'M02',
      internet: 'tugao',
      lost: 'voice3',
      interview: 'F07',
      scam: 'M02',
    },
  },
  uk: { words: ['omni'], calls: {} },
}
export const { words: WORD_VOICES, calls: CALL_VOICES } = CASTS[COURSE.id]

/** Random-looking, but the same every time, so that adding a text never reshuffles the others. */
const shuffled = (text: string) => WORD_VOICES[parseInt(audioName(text).slice(-6), 36) % WORD_VOICES.length]!

/** Who says each text. */
export const CAST: Record<string, { text: string; voice: string }> = Object.fromEntries([
  ...[...spokenTexts(BLOCKS), ...(COURSE.script?.lessons ?? []).flatMap(l => l.letters.map(x => x.word))].map(text => ({ text, voice: shuffled(text) })),
  ...CALLS.flatMap(c => callTexts([c]).map(text => ({ text, voice: CALL_VOICES[c.id] ?? WORD_VOICES[0]! }))),
].map(line => [audioName(line.text), line]))
