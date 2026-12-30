import type { VerbInfo } from '../../content/course.ts'

export const TENSES = ['present', 'continuous', 'past', 'future', 'perfect', 'conditional'] as const
type Tense = (typeof TENSES)[number]
/** The past and the participle are given only where they are irregular. */
export type EnVerb = { inf: string; uk: string; pt: string; past?: string; participle?: string }

const PERSONS = ['I', 'you', 'he, she, it', 'we', 'they']
/** The last consonant is doubled before *-ed* and *-ing*. */
const DOUBLED = new Set(['get', 'stop', 'plan', 'forget', 'swim', 'hug', 'quit', 'chop', 'admit', 'regret', 'put', 'run', 'travel'])
/** These describe a state, and are hardly ever used in the continuous. */
const STATES = new Set(['know', 'understand', 'like', 'want', 'need', 'cost', 'seem', 'hate', 'owe', 'agree', 'disagree', 'deserve', 'trust', 'love', 'forgive', 'fancy'])
const stem = (inf: string) => (DOUBLED.has(inf) ? inf + inf.at(-1) : inf)

export const thirdPerson = (inf: string) => ({ be: 'is', have: 'has' })[inf] ?? (/[^aeiou]y$/.test(inf) ? `${inf.slice(0, -1)}ies` : /(s|x|z|ch|sh|o)$/.test(inf) ? `${inf}es` : `${inf}s`)
export const ingForm = (inf: string) => (inf === 'be' ? 'being' : /[^eoy]e$/.test(inf) ? `${inf.slice(0, -1)}ing` : `${stem(inf)}ing`)
export const edForm = (inf: string) => (/e$/.test(inf) ? `${inf}d` : /[^aeiou]y$/.test(inf) ? `${inf.slice(0, -1)}ied` : `${stem(inf)}ed`)

export function infoOf(v: EnVerb, native: 'uk' | 'pt'): VerbInfo {
  const { inf } = v
  const past = v.past ?? edForm(inf)
  const participle = v.participle ?? past
  const [s, ing] = [thirdPerson(inf), ingForm(inf)]
  const present = inf === 'be' ? ['am', 'are', 'is', 'are', 'are'] : [inf, inf, s, inf, inf]
  const forms: Record<Tense, string[]> = {
    present,
    continuous: ['am', 'are', 'is', 'are', 'are'].map(be => `${be} ${ing}`),
    past: inf === 'be' ? ['was', 'were', 'was', 'were', 'were'] : PERSONS.map(() => past),
    future: PERSONS.map(() => `will ${inf}`),
    perfect: ['have', 'have', 'has', 'have', 'have'].map(have => `${have} ${participle}`),
    conditional: PERSONS.map(() => `would ${inf}`),
  }
  const irregular: Record<Tense, (i: number) => boolean> = {
    present: i => inf === 'be' || (inf === 'have' && i === 2),
    past: () => v.past !== undefined || inf === 'be',
    perfect: () => v.past !== undefined || v.participle !== undefined,
    continuous: () => false, future: () => false, conditional: () => false,
  }
  return {
    inf, meaning: v[native],
    irregular: inf === 'be' || v.past !== undefined,
    forms: new Set([inf, ing, participle, ...present, ...forms.past]),
    table: tense => (tense === 'continuous' && STATES.has(inf) ? [] : forms[tense as Tense]).map((form, i) => ({ person: PERSONS[i]!, form, irregular: irregular[tense as Tense](i) })),
  }
}
