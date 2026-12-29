import { stripAccents } from './answer.ts'
import { allForms, type Verb } from './conjugate.ts'

const plain = (s: string) => stripAccents(s.trim().toLowerCase())

/** Finds verbs by infinitive, any form, or Ukrainian meaning. Best matches first. */
export function searchVerbs(query: string, verbs: Verb[]): Verb[] {
  const q = plain(query)
  if (!q) return verbs
  const score = (v: Verb) => {
    const inf = plain(v.inf)
    if (inf === q) return 0
    if (inf.startsWith(q)) return 1
    if (plain(v.uk).split(/[^\p{L}’']+/u).some(w => w.startsWith(q))) return 2
    return [...allForms([v])].some(f => plain(f).startsWith(q)) ? 3 : 9
  }
  return verbs.map(v => [score(v), v] as const).filter(([s]) => s < 9).sort((a, b) => a[0] - b[0]).map(([, v]) => v)
}
