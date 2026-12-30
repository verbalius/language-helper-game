import type { Course } from '../../content/course.ts'
import { blocksIn, callsIn, callsWithMore, lessonsIn, nativeOf } from '../../content/native.ts'
import { LESSONS } from './alphabet.ts'
import { BLOCKS } from './blocks/index.ts'
import { CALLS as FIRST_CALLS } from './calls.ts'
import { MORE } from './more-calls.ts'
import * as EN from './natives/en/index.ts'
import { answers, latin } from './script.ts'
import { LETTER_STRINGS, S, SCRIPT_STRINGS } from './strings.ts'
import { VERBS } from './verb-list.ts'
import { infoOf, TENSES } from './verbs.ts'

const CALLS = callsWithMore(FIRST_CALLS, MORE)

/** Ukrainian, explained in European Portuguese. */
export const IN_PORTUGUESE: Course = {
  id: 'uk',
  native: 'pt',
  lang: 'uk-UA',
  blocks: BLOCKS,
  calls: CALLS,
  verbs: VERBS.map(v => infoOf(v)),
  tenses: TENSES,
  moreForms: [],
  strings: S,
  keyboard: [[...'йцукенгшщзхї'], [...'фівапролджє'], [...'ґячсмитьбю’']],
  answers,
  letters: { lessons: LESSONS, optional: false, strings: LETTER_STRINGS },
  script: { latin, strings: SCRIPT_STRINGS },
  sample: 'Хто ра́но встає́, тому́ Бог дає́.',
  database: 'learn-uk',
  backupName: 'ucraniano',
}
const inEnglish = (): Course => ({
  ...IN_PORTUGUESE,
  native: 'en',
  blocks: blocksIn(BLOCKS, EN.PACKS),
  calls: callsIn(CALLS, EN.CALLS),
  verbs: VERBS.map(v => infoOf({ ...v, meaning: EN.VERBS[v.inf]! }, 'pair')),
  strings: EN.STRINGS,
  letters: { ...IN_PORTUGUESE.letters, lessons: lessonsIn(LESSONS, EN.LESSONS), strings: EN.LETTER_STRINGS },
  script: { latin, strings: EN.SCRIPT_STRINGS },
})
export const COURSE = nativeOf(['pt', 'en']) === 'en' ? inEnglish() : IN_PORTUGUESE
