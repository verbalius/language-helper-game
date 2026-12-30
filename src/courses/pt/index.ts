import type { Course } from '../../content/course.ts'
import { BLOCKS } from './blocks/index.ts'
import { CALLS } from './calls.ts'
import { allForms, conjugate, isIrregular, TENSES, type Tense } from './conjugate.ts'
import { LESSONS, LETTER_STRINGS } from './letters.ts'
import { S } from './strings.ts'
import { VERBS } from './verbs.ts'

const PERSONS = ['eu', 'tu', 'ele, ela, você', 'nós', 'eles, elas, vocês']

/** European Portuguese, explained in Ukrainian. */
export const COURSE: Course = {
  id: 'pt',
  lang: 'pt-PT',
  blocks: BLOCKS,
  calls: CALLS,
  verbs: VERBS.map(v => ({
    inf: v.inf,
    meaning: v.meaning,
    irregular: isIrregular(v),
    forms: allForms([v]),
    table: tense => conjugate(v, tense as Tense).map((f, i) => ({ person: PERSONS[i]!, ...f })),
  })),
  tenses: TENSES,
  moreForms: ['a', 'à', 'e', 'é', 'avó', 'avô', 'pode', 'pôde', 'por', 'pôr', 'esta', 'está', 'da', 'dá', 'de', 'dê', 'nos', 'nós', 'pais', 'país'],
  strings: S,
  keyboard: [[...'áàâãçéêíóôõú']],
  letters: { lessons: LESSONS, optional: true, strings: LETTER_STRINGS },
  answers: { article: /^(o|a|os|as) / },
  sample: 'Quem não arrisca não petisca.',
  database: 'learn-pt',
  backupName: 'portuguese',
}
