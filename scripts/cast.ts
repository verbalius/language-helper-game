import { BLOCKS, CALLS, COURSE } from '../src/content/index.ts'
import { audioName, letterWords, spokenTexts } from '../src/speech/audio.ts'

type Cast = {
  /** Share the words, phrases and sentences evenly. */
  words: string[]
  /** Who phones and who answers for the learner: always a woman and a man, so that the two are easy to tell apart. */
  calls: Record<string, [caller: string, learner: string]>
}
/**
 * F07 and M02 belong to tiny-voca (make-audio-pt.py), tugao, voice3 and voice4 to Piper
 * (make-audio-piper.py), and OmniVoice made up omni and omni-man (make-audio-uk.py).
 * Women: F07, tugao, voice3, omni. Men: M02, voice4, omni-man.
 */
const CASTS: Record<typeof COURSE.id, Cast> = {
  pt: {
    words: ['F07', 'M02'],
    calls: {
      courier: ['tugao', 'M02'],
      restaurant: ['voice4', 'F07'],
      day: ['F07', 'M02'],
      clinic: ['F07', 'M02'],
      plumber: ['tugao', 'M02'],
      flat: ['M02', 'F07'],
      internet: ['tugao', 'M02'],
      lost: ['voice3', 'M02'],
      interview: ['F07', 'M02'],
      scam: ['M02', 'F07'],
    },
  },
  uk: {
    words: ['omni'],
    calls: {
      courier: ['omni-man', 'omni'],
      restaurant: ['omni-man', 'omni'],
      day: ['omni', 'omni-man'],
      clinic: ['omni', 'omni-man'],
      plumber: ['omni-man', 'omni'],
      flat: ['omni', 'omni-man'],
      internet: ['omni', 'omni-man'],
      wallet: ['omni-man', 'omni'],
      interview: ['omni', 'omni-man'],
      bank: ['omni-man', 'omni'],
    },
  },
}
export const { words: WORD_VOICES, calls: CALL_VOICES } = CASTS[COURSE.id]

/** Random-looking, but the same every time, so that adding a text never reshuffles the others. */
const shuffled = (text: string) => WORD_VOICES[parseInt(audioName(text).slice(-6), 36) % WORD_VOICES.length]!

/** Who says each text. */
export const CAST: Record<string, { text: string; voice: string }> = Object.fromEntries([
  ...[...spokenTexts(BLOCKS), ...letterWords(COURSE.letters.lessons)].map(text => ({ text, voice: shuffled(text) })),
  ...CALLS.flatMap(c => {
    const [caller, learner] = CALL_VOICES[c.id]!
    return c.turns.flatMap(({ text, reply }) => [{ text, voice: caller }, ...(reply ? [{ text: reply.answer, voice: learner }] : [])])
  }),
].map(line => [audioName(line.text), line]))
