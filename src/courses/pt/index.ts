import type { Course } from '../../content/course.ts'
import { extrasIn } from '../../content/extra.ts'
import { blocksIn, callsIn, callsWithMore, lessonsIn, nativeOf, verbsIn } from '../../content/native.ts'
import { BLOCKS } from './blocks/index.ts'
import { CALLS as FIRST_CALLS } from './calls.ts'
import { allForms, conjugate, isIrregular, TENSES, type Tense } from './conjugate.ts'
import { EXTRAS } from './extras.ts'
import { LESSONS, LETTER_STRINGS } from './letters.ts'
import { MORE } from './more-calls.ts'
import * as EN from './natives/en/index.ts'
import { S } from './strings.ts'
import { VERBS } from './verbs.ts'

const CALLS = callsWithMore(FIRST_CALLS, MORE)
const PERSONS = ['eu', 'tu', 'ele, ela, você', 'nós', 'eles, elas, vocês']

/** European Portuguese, explained in Ukrainian. */
export const IN_UKRAINIAN: Course = {
  id: 'pt',
  native: 'uk',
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
  extras: extrasIn(EXTRAS, ['uk', 'en'], 'uk'),
  trainer: {
    frames: {
      present: 'Todos os dias {p} ___.', preterite: 'Ontem {p} ___.', imperfect: 'Antigamente {p} ___.', future: 'Amanhã {p} ___.', conditional: 'Nesse caso, {p} ___.',
      presentSubjunctive: 'É preciso que {p} ___.', pluperfect: 'Nessa altura, {p} já ___.', presentPerfect: 'Ultimamente {p} ___.', personalInfinitive: 'Isto é para {p} ___.',
      futureSubjunctive: 'Quando {p} ___, …', imperfectSubjunctive: 'Se {p} ___, …',
    },
    skip: ['acontecer', 'ferver', 'chover', 'doer', 'custar', 'haver'],
  },
  moreForms: ['a', 'à', 'e', 'é', 'avó', 'avô', 'pode', 'pôde', 'por', 'pôr', 'esta', 'está', 'da', 'dá', 'de', 'dê', 'nos', 'nós', 'pais', 'país'],
  strings: S,
  keyboard: [[...'áàâãéêíóôõú'], [...'qwertyuiop'], [...'asdfghjklç'], [...'zxcvbnm-']],
  letters: { lessons: LESSONS, optional: true, strings: LETTER_STRINGS },
  answers: { article: /^(o|a|os|as) / },
  sample: 'Quem não arrisca não petisca.',
  database: 'learn-pt',
  backupName: 'portuguese',
}
const inEnglish = (): Course => ({
  ...IN_UKRAINIAN,
  native: 'en',
  blocks: blocksIn(BLOCKS, EN.PACKS),
  calls: callsIn(CALLS, EN.CALLS),
  extras: extrasIn(EXTRAS, ['uk', 'en'], 'en'),
  verbs: verbsIn(IN_UKRAINIAN.verbs, EN.VERBS),
  strings: EN.STRINGS,
  letters: { ...IN_UKRAINIAN.letters, lessons: lessonsIn(LESSONS, EN.LESSONS), strings: EN.LETTER_STRINGS },
})
export const COURSE = nativeOf(['uk', 'en']) === 'en' ? inEnglish() : IN_UKRAINIAN
