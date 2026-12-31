import type { Strings } from '../courses/pt/strings.ts'
import type { Native } from './native.ts'
import type { Extra } from './extra.ts'
import type { Block, Call } from './types.ts'

export type VerbRow = { person: string; form: string; irregular: boolean; /** Other right answers, not shown in the table. */ alts?: string[] }
export type VerbInfo = {
  inf: string
  meaning: string
  irregular: boolean
  /** Every form, to find a verb by any of them. */
  forms: ReadonlySet<string>
  table: (tense: string) => VerbRow[]
}
/** `letter` is shown as it is; `reading` says how the word sounds, where it can't be worked out from the letters. */
export type Letter = { letter: string; sound: string; word: string; meaning: string; reading?: string }
export type LetterLesson = { title: string; intro: string; letters: Letter[] }
/** Lessons on letters and their sounds, before the first block. */
export type Letters = {
  lessons: LetterLesson[]
  /** Learners who never said whether they can read are taken to be able to. */
  optional: boolean
  strings: {
    alphabet: string
    lesson: (n: number, of: number) => string
    askSound: string
    askReading: string
    lessonDone: string
    lessonDoneText: (n: number, of: number) => string
    nextLesson: string
    firstBlock: string
    start: string
    /** On the first visit. */
    canRead: string
    canReadHelp: string
    yes: string
    no: string
  }
}
/** For a language with an alphabet of its own. */
export type Script = {
  /** Spells a text in Latin letters. */
  latin: (text: string) => string
  strings: {
    latin: string
    latinHelp: string
  }
}
/** How strictly an answer is compared. */
export type AnswerRules = {
  /** Words that may be forgotten at the start of an answer. */
  article?: RegExp
  /** Removes what a learner need not type, such as stress marks. */
  plain?: (s: string) => string
}
/** Everything that differs between the apps. The engine knows no language. */
export type Course = {
  id: 'pt' | 'uk' | 'en'
  /** Of the language taught. */
  lang: string
  /** The language it is explained in. */
  native: Native
  blocks: Block[]
  calls: Call[]
  /** Lessons on changing words, beside the blocks. */
  extras: Extra[]
  verbs: VerbInfo[]
  /** In the order they are shown. */
  tenses: readonly string[]
  /** For practising forms: a sentence for each tense, with `{p}` for the person, and verbs that make no sense there. */
  trainer: { frames: Record<string, string>; skip: string[] }
  /** Real words the content doesn't contain, but which are not typos either. */
  moreForms: string[]
  strings: Strings
  /** Rows of keys under the answer field: every letter an answer needs, as the phone's own keyboard stays closed. */
  keyboard: string[][]
  answers: AnswerRules
  letters: Letters
  script?: Script
  /** Said when the sound is tried out in the settings. */
  sample: string
  /** Never change once released: learners' progress is stored under it. */
  database: string
  backupName: string
}
