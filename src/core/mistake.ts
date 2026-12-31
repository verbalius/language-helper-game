import type { AnswerRules, VerbInfo } from '../content/course.ts'
import { normalise, stripAccents } from './answer.ts'

export type Mistake =
  | { kind: 'accent' | 'otherAccent' | 'noArticle' | 'otherArticle' | 'spacing' | 'order' | 'ending' | 'spelling' | 'several' | 'other' }
  | { kind: 'missing' | 'extra'; words: string }
  /** Another form of the right verb. A person or tense is named only where it is what differs. */
  | { kind: 'form'; inf: string; typed?: string; wanted?: string; tenses?: [typed: string, wanted: string] }
  /** A real word, but with another meaning. */
  | { kind: 'word'; word: string; meaning: string }
export type Explained = { mistake: Mistake; expected: string }
/** `meaningOf` finds a word that the app teaches. */
export type Language = { verbs: VerbInfo[]; tenses: readonly string[]; rules: AnswerRules; meaningOf: (word: string) => string | undefined; /** The tense asked for, where several share a form. */ tense?: string }

const STRESS = /\u0301/g
/** Letters, each with the marks that sit on it. */
const letters = (s: string) => s.normalize('NFC').match(/\P{M}\p{M}*/gu) ?? []
const same = (s: string) => s.replace(STRESS, '').toLowerCase().replace(/['ʼ‘`´]/, '’')

/** For each letter of `a` and of `b`: whether it has a partner in the other text. */
function align(a: string[], b: string[]): [boolean[], boolean[]] {
  const longest = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      longest[i]![j] = a[i] === b[j] ? longest[i + 1]![j + 1]! + 1 : Math.max(longest[i + 1]![j]!, longest[i]![j + 1]!)
  const [inA, inB] = [a.map(() => false), b.map(() => false)]
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    if (a[i] === b[j]) inA[i++] = inB[j++] = true
    else if (longest[i + 1]![j]! >= longest[i]![j + 1]!) i++
    else j++
  }
  return [inA, inB]
}
const distance = (a: string, b: string) => {
  const [x, y] = align([...a], [...b])
  return Math.max(x.filter(ok => !ok).length, y.filter(ok => !ok).length)
}

export type Part = { text: string; wrong: boolean }
/** Splits both texts into parts, so that the letters that differ can be marked. */
export function difference(typed: string, expected: string): [Part[], Part[]] {
  const [a, b] = [letters(typed), letters(expected)]
  const parts = (all: string[], found: boolean[]) => all.reduce<Part[]>((out, text, i) => {
    const wrong = !found[i] && /\p{L}|-/u.test(text)
    const last = out.at(-1)
    if (last?.wrong === wrong) last.text += text
    else out.push({ text, wrong })
    return out
  }, [])
  const [inA, inB] = align(a.map(same), b.map(same))
  return [parts(a, inA), parts(b, inB)]
}

/** The words of `long` that are left when `short` is taken out in order, or nothing if it doesn't fit. */
function left(short: string[], long: string[]): string[] | undefined {
  let i = 0
  const rest = long.filter(w => (w === short[i] ? (i++, false) : true))
  return i === short.length && rest.length ? rest : undefined
}

function verbForm(typed: string, wanted: string, { verbs, tenses, rules, tense: asked }: Language): Mistake | undefined {
  const plain = (s: string) => normalise(s, rules)
  const verb = verbs.find(v => [typed, wanted].every(w => [...v.forms].some(f => plain(f) === w)))
  if (!verb) return
  // *Beber* is simply the infinitive, although other tenses share it, unless one of those was asked for.
  const bare = plain(verb.inf)
  const own = !verb.table(tenses[0]!).some(r => plain(r.form) === bare)
  const uses = (form: string) => tenses.filter(t => !(own && form === bare && t !== asked)).flatMap(tense => verb.table(tense).filter(r => plain(r.form) === form).map(r => ({ tense, person: r.person })))
  const [mine, all] = [uses(typed), uses(wanted)]
  const right = all.some(u => u.tense === asked) ? all.filter(u => u.tense === asked) : all
  const inf = verb.inf
  const persons = (list: typeof mine, tense: string) => [...new Set(list.filter(u => u.tense === tense).map(u => u.person))].join(' / ')
  if (!right.length || !mine.length) return { kind: 'form', inf, ...(right.length && { wanted: persons(right, right[0]!.tense) }) }
  const tense = right.find(r => mine.some(m => m.tense === r.tense))?.tense
  if (tense) return { kind: 'form', inf, typed: persons(mine, tense), wanted: persons(right, tense) }
  return { kind: 'form', inf, tenses: [mine[0]!.tense, right[0]!.tense] }
}

function oneWord(typed: string, wanted: string, language: Language): Mistake {
  const form = verbForm(typed, wanted, language)
  if (form) return form
  const meaning = language.meaningOf(typed)
  if (meaning) return { kind: 'word', word: typed, meaning }
  let stem = 0
  while (stem < typed.length && typed[stem] === wanted[stem]) stem++
  const rest = Math.max(typed.length, wanted.length) - stem
  if (stem >= 3 && rest <= 2) return { kind: 'ending' }
  return { kind: distance(typed, wanted) <= (wanted.length <= 4 ? 1 : 2) ? 'spelling' : 'other' }
}

function compare(typed: string, wanted: string, language: Language): Mistake | undefined {
  if (typed === wanted) return
  if (stripAccents(typed) === stripAccents(wanted)) return (!/ /.test(typed) && verbForm(typed, wanted, language)) || { kind: typed === stripAccents(typed) ? 'accent' : 'otherAccent' }
  const { article } = language.rules
  if (article?.test(wanted)) {
    const [mine, right] = [typed, wanted].map(s => stripAccents(s.replace(article, '')))
    if (mine === right) return { kind: article.test(typed) ? 'otherArticle' : 'noArticle' }
  }
  if (typed.replace(/[ -]/g, '') === wanted.replace(/[ -]/g, '')) return { kind: 'spacing' }
  const [a, b] = [typed.split(' '), wanted.split(' ')]
  if (a.length === b.length) {
    if ([...a].sort().join() === [...b].sort().join()) return { kind: 'order' }
    const wrong = a.flatMap((w, i) => (w === b[i] ? [] : [i]))
    if (wrong.length === 1) return oneWord(a[wrong[0]!]!, b[wrong[0]!]!, language)
    return { kind: distance(typed, wanted) <= 2 ? 'spelling' : wrong.length < a.length ? 'several' : 'other' }
  }
  const missing = left(a, b)
  if (missing) return { kind: 'missing', words: missing.join(' ') }
  const extra = left(b, a)
  if (extra) return { kind: 'extra', words: extra.join(' ') }
  // Only the article was forgotten, and the word itself has a mistake.
  const bare = article ? wanted.replace(article, '') : wanted
  if (bare !== wanted && bare.split(' ').length === a.length) return compare(typed, bare, language)
  return { kind: 'other' }
}

/** Says what went wrong, compared with whichever right answer the learner was closest to. */
export function explain(typed: string, answers: string[], language: Language): Explained | undefined {
  const text = normalise(typed, language.rules)
  if (!text) return
  const found = answers.map(expected => ({ expected, mistake: compare(text, normalise(expected, language.rules), language) }))
  if (found.some(f => !f.mistake)) return
  const best = found.find(f => f.mistake!.kind !== 'other' && f.mistake!.kind !== 'several') ?? found[0]!
  return { expected: best.expected, mistake: best.mistake! }
}
