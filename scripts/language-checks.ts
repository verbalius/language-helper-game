import { createHash } from 'node:crypto'

const BRAZILIAN = new Set(['ônibus', 'trem', 'celular', 'banheiro', 'geladeira', 'xícara', 'sorvete'])
const NOT_GERUNDS = new Set(['lindo', 'quando'])
const ESTAR = /^(est(ou|ás|á|amos|ão|ive|iveste|eve|ivemos|iveram|ava|avas|ávamos|avam|arei|arás|ará|aremos|arão|aria|arias|aríamos|ariam|eja|ejas|ejamos|ejam|ar))$/
const words = (s: string) => s.normalize('NFC').match(/[\p{L}\u0301]+/gu) ?? []
const sha = (s: string) => createHash('sha256').update(s).digest('hex')

/** What is wrong with a European Portuguese text. `avoid` holds hashes of names to keep out. */
export function portugueseProblems(text: string, avoid: string[] = []): string[] {
  const problems: string[] = []
  const list = words(text)
  const lower = list.map(w => w.toLowerCase())
  const bad = lower.find(w => BRAZILIAN.has(w))
  if (bad) problems.push(`Brazilian word "${bad}"`)
  if (lower.join(' ').includes('café da manhã')) problems.push('Brazilian phrase "café da manhã"')
  const gerund = lower.find((w, i) => i > 0 && /[aei]ndo$/.test(w) && !NOT_GERUNDS.has(w) && ESTAR.test(lower[i - 1]!))
  if (gerund) problems.push(`"estar" + "${gerund}" should be "estar a" + infinitive`)
  if (list.some(w => /^\p{Lu}/u.test(w) && avoid.includes(sha(w)))) problems.push('contains a word to avoid')
  return problems
}

const AMERICAN = /\b(colou?r(?<!colour)|favorite|neighbor|center|theater|gray|apologize|realize|organize|recognize|gotten|apartment|elevator|vacation|trash|garbage|sidewalk|gasoline|cellphone|pants|cookie|candy|fall semester|traveling|canceled|license plate|mom)s?\b/i
/** What is wrong with a British English text. */
export function englishProblems(text: string): string[] {
  const problems: string[] = []
  const american = text.match(AMERICAN)
  if (american) problems.push(`American "${american[0]}"`)
  if (/\p{Script=Cyrillic}/u.test(text)) problems.push('Cyrillic letter')
  if (/['ʼ‘`"]/.test(text)) problems.push('wrong apostrophe or quote, use ’')
  return problems
}

const VOWELS = /[аеиіоуєїюя]/gi
/** What is wrong with a Ukrainian text: every word of two or more syllables needs exactly one stress mark. Endings and prefixes such as *-ою* and *пере-* need none. */
export function ukrainianProblems(text: string): string[] {
  const problems: string[] = []
  if (/[ыэъё]/i.test(text)) problems.push('Russian letter')
  if (/[a-z]/i.test(text)) problems.push('Latin letter')
  if (/['ʼ‘`]/.test(text)) problems.push('wrong apostrophe, use ’')
  if (/(^|[^аеиіоуєїюя])\u0301/i.test(text)) problems.push('stress mark not after a vowel')
  for (const w of text.normalize('NFC').replace(/\p{L}+-(?!\p{L})/gu, '').match(/(?<!-)(?<![\p{L}\u0301’])[\p{L}\u0301’]+/gu) ?? []) {
    const vowels = (w.match(VOWELS) ?? []).length
    const marks = (w.match(/\u0301/g) ?? []).length
    if (vowels > 1 && marks !== 1) problems.push(`"${w}" has ${marks} stress marks`)
  }
  return problems
}
