import type { Course } from '../../content/course.ts'
import { LESSONS } from './alphabet.ts'
import { BLOCKS } from './blocks/index.ts'
import { CALLS } from './calls.ts'
import { answers, latin } from './script.ts'
import { LETTER_STRINGS, S, SCRIPT_STRINGS } from './strings.ts'
import { VERBS } from './verb-list.ts'
import { infoOf, TENSES } from './verbs.ts'

/** Ukrainian, explained in European Portuguese. */
export const COURSE: Course = {
  id: 'uk',
  lang: 'uk-UA',
  blocks: BLOCKS,
  calls: CALLS,
  verbs: VERBS.map(infoOf),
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
