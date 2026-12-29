export type Verdict = 'correct' | 'accent' | 'article' | 'wrong'
export type Check = { verdict: Verdict; expected: string }

const RANK: Record<Verdict, number> = { correct: 0, accent: 1, article: 2, wrong: 3 }
const ARTICLE = /^(o|a|os|as) /

export const stripAccents = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC')

const clean = (s: string) =>
  s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\u2010\u2011\u2013]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/ ?[.!?…]+$/u, '')

function compare(input: string, target: string, known: ReadonlySet<string>): Verdict {
  if (input === target) return 'correct'
  if (stripAccents(input) !== stripAccents(target)) return 'wrong'
  const typed = input.split(/[ -]/)
  const wanted = target.split(/[ -]/)
  // A different accent that spells another real word is a mistake, not a typo.
  return typed.some((w, i) => w !== wanted[i] && known.has(w)) ? 'wrong' : 'accent'
}

function judge(input: string, target: string, known: ReadonlySet<string>): Verdict {
  const whole = compare(input, target, known)
  if (whole !== 'wrong' || !ARTICLE.test(target) || ARTICLE.test(input)) return whole
  return compare(input, target.replace(ARTICLE, ''), known) === 'wrong' ? 'wrong' : 'article'
}

export function checkAnswer(input: string, expected: string, alts: string[], knownForms: ReadonlySet<string>): Check {
  const typed = clean(input)
  let best: Check = { verdict: 'wrong', expected }
  if (!typed) return best
  for (const candidate of [expected, ...alts]) {
    const verdict = judge(typed, clean(candidate), knownForms)
    if (RANK[verdict] < RANK[best.verdict]) best = { verdict, expected: candidate }
  }
  return best
}
