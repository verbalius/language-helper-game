import { BLOCKS, CALLS, COURSE, EXTRAS } from '../src/content/index.ts'
import { scriptsOf } from '../src/content/types.ts'
import { askAgain, audioName, letterWords, spokenTexts } from '../src/speech/audio.ts'
import { SPEAKER, plain } from './speaker.ts'

type Cast = {
  /** A woman and a man, who share the words, phrases and sentences evenly. */
  words: [woman: string, man: string]
  /**
   * The other person and the learner in the conversations that end each block: a woman and a man, who keep
   * their voices to the end. In the `swapped` blocks the learner is the woman, because of the wording ("я була").
   */
  talks: { pair: [other: string, learner: string]; swapped?: number[] }
  /** Who phones and who answers for the learner: always a woman and a man, so that the two are easy to tell apart. */
  calls: Record<string, [caller: string, learner: string]>
}
/**
 * Pokka (make-audio-pokka.py) speaks everything but some Portuguese phone calls. There F07 belongs
 * to tiny-voca (make-audio-pt.py), tugao, voice3 and voice4 to Piper (make-audio-piper.py).
 * make-audio-omni.py (omni, omni-man, omni-pt) and make-audio-reverb.py (reverb-en, reverb-en-man,
 * reverb-pt) made earlier versions and are kept for comparing.
 * Women: pokka-pt, pokka-uk, pokka-en, F07, tugao, voice3. Men: pokka-pt-man, pokka-uk-man, pokka-en-man, voice4.
 */
const CASTS: Record<typeof COURSE.id, Cast> = {
  pt: {
    words: ['pokka-pt', 'pokka-pt-man'],
    talks: { pair: ['pokka-pt', 'pokka-pt-man'] },
    calls: {
      courier: ['tugao', 'pokka-pt-man'],
      restaurant: ['voice4', 'F07'],
      day: ['F07', 'pokka-pt-man'],
      haircut: ['F07', 'pokka-pt-man'],
      clinic: ['F07', 'pokka-pt-man'],
      plumber: ['tugao', 'pokka-pt-man'],
      tshirt: ['voice4', 'F07'],
      flat: ['pokka-pt-man', 'F07'],
      internet: ['tugao', 'pokka-pt-man'],
      fire: ['tugao', 'pokka-pt-man'],
      lost: ['voice3', 'pokka-pt-man'],
      interview: ['F07', 'pokka-pt-man'],
      scam: ['pokka-pt-man', 'F07'],
    },
  },
  uk: {
    words: ['pokka-uk', 'pokka-uk-man'],
    talks: { pair: ['pokka-uk', 'pokka-uk-man'], swapped: [1, 2, 3, 5, 6, 7, 11, 12, 16, 18, 19, 22, 24] },
    calls: {
      courier: ['pokka-uk-man', 'pokka-uk'],
      restaurant: ['pokka-uk-man', 'pokka-uk'],
      day: ['pokka-uk', 'pokka-uk-man'],
      haircut: ['pokka-uk', 'pokka-uk-man'],
      clinic: ['pokka-uk', 'pokka-uk-man'],
      plumber: ['pokka-uk-man', 'pokka-uk'],
      tshirt: ['pokka-uk-man', 'pokka-uk'],
      flat: ['pokka-uk', 'pokka-uk-man'],
      internet: ['pokka-uk', 'pokka-uk-man'],
      fire: ['pokka-uk', 'pokka-uk-man'],
      wallet: ['pokka-uk-man', 'pokka-uk'],
      interview: ['pokka-uk', 'pokka-uk-man'],
      bank: ['pokka-uk-man', 'pokka-uk'],
    },
  },
  en: {
    words: ['pokka-en', 'pokka-en-man'],
    talks: { pair: ['pokka-en', 'pokka-en-man'] },
    calls: {
      courier: ['pokka-en-man', 'pokka-en'],
      restaurant: ['pokka-en', 'pokka-en-man'],
      day: ['pokka-en', 'pokka-en-man'],
      haircut: ['pokka-en', 'pokka-en-man'],
      clinic: ['pokka-en', 'pokka-en-man'],
      plumber: ['pokka-en-man', 'pokka-en'],
      tshirt: ['pokka-en-man', 'pokka-en'],
      flat: ['pokka-en', 'pokka-en-man'],
      internet: ['pokka-en-man', 'pokka-en'],
      fire: ['pokka-en', 'pokka-en-man'],
      lost: ['pokka-en', 'pokka-en-man'],
      interview: ['pokka-en-man', 'pokka-en'],
      scam: ['pokka-en-man', 'pokka-en'],
    },
  },
}
export const { words: WORD_VOICES, calls: CALL_VOICES } = CASTS[COURSE.id]
export const talkVoices = (block: number) => {
  const { pair: [other, learner], swapped = [] } = CASTS[COURSE.id].talks
  return swapped.includes(block) ? { them: learner, you: other } : { them: other, you: learner }
}

/** Random-looking, but the same every time, so that adding a text never reshuffles the others. */
const shuffled = (text: string) => WORD_VOICES[parseInt(audioName(text).slice(-6), 36) % WORD_VOICES.length]!

const { woman, man } = SPEAKER[COURSE.id]
const wordVoice = (text: string) => (woman.includes(plain(text)) ? WORD_VOICES[0] : man.includes(plain(text)) ? WORD_VOICES[1] : shuffled(text))

/** Who says each text. */
export const CAST: Record<string, { text: string; voice: string }> = Object.fromEntries([
  ...[...spokenTexts(BLOCKS, EXTRAS), ...letterWords(COURSE.letters.lessons)].map(text => ({ text, voice: wordVoice(text) })),
  ...BLOCKS.flatMap(b => b.conversation.map(l => ({ text: l.who === 'them' ? l.text : l.answer, voice: talkVoices(b.id)[l.who] }))),
  ...CALLS.flatMap(c => {
    const [caller, learner] = CALL_VOICES[c.id]!
    return scriptsOf(c).flatMap(s => s.turns).flatMap(({ text, reply }) => [{ text, voice: caller }, ...(reply ? [{ text: reply.answer, voice: learner }] : [])])
  }),
].map(line => [audioName(line.text), line]).concat(CALLS.map(c => [audioName(askAgain(c)), { text: COURSE.strings.callRepeat, voice: CALL_VOICES[c.id]![1] }])))
