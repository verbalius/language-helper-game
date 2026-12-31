import type { Course } from '../../content/course.ts'
import { extrasIn } from '../../content/extra.ts'
import { blocksIn, callsIn, callsWithMore, nativeOf, withMore } from '../../content/native.ts'
import { answers } from './answers.ts'
import { BLOCKS } from './blocks/index.ts'
import { CALLS as FIRST_CALLS } from './calls.ts'
import { EXTRAS } from './extras.ts'
import { LETTERS } from './letters.ts'
import { MORE } from './more-calls.ts'
import { PACKS } from './natives/pt/blocks.ts'
import { CALLS as CALLS_PT } from './natives/pt/calls.ts'
import { MORE as MORE_PT } from './natives/pt/more-calls.ts'
import { STRINGS } from './strings.ts'
import { VERBS } from './verb-list.ts'
import { infoOf, TENSES } from './verbs.ts'

const CALLS = callsWithMore(FIRST_CALLS, MORE)
const about = (native: 'uk' | 'pt') => ({ native, extras: extrasIn(EXTRAS, ['uk', 'pt'], native), verbs: VERBS.map(v => infoOf(v, native)), strings: STRINGS[native], letters: LETTERS[native] })
/** British English, explained in Ukrainian. */
export const IN_UKRAINIAN: Course = {
  id: 'en',
  lang: 'en-GB',
  ...about('uk'),
  blocks: BLOCKS,
  calls: CALLS,
  tenses: TENSES,
  trainer: {
    frames: {
      present: 'Every day {p} ___.', continuous: 'Right now {p} ___.', past: 'Yesterday {p} ___.', pastContinuous: 'At that moment {p} ___.', future: 'Tomorrow {p} ___.',
      perfect: 'So far, {p} ___.', pastPerfect: 'By then, {p} ___.', conditional: 'In that case, {p} ___.',
    },
    skip: ['cost'],
  },
  moreForms: ['a', 'an', 'the', 'there', 'their', 'then', 'than', 'were', 'where', 'its', 'whose', 'two', 'too', 'to', 'of', 'off', 'quite', 'quiet', 'lose', 'loose'],
  keyboard: [[...'qwertyuiop'], [...'asdfghjkl'], [...'zxcvbnm’-']],
  answers,
  sample: 'Better late than never.',
  database: 'learn-en',
  backupName: 'english',
}
const inPortuguese = (): Course => ({ ...IN_UKRAINIAN, ...about('pt'), blocks: blocksIn(BLOCKS, PACKS), calls: callsIn(CALLS, withMore(CALLS_PT, MORE_PT)) })
export const COURSE = nativeOf(['uk', 'pt']) === 'pt' ? inPortuguese() : IN_UKRAINIAN
