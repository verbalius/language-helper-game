import { stripAccents } from './answer.ts'
import type { VerbInfo } from '../content/course.ts'

const plain = (s: string) => stripAccents(s.trim().toLowerCase())

/** Finds verbs by infinitive, any form, or meaning. Best matches first. */
export function searchVerbs(query: string, verbs: VerbInfo[]): VerbInfo[] {
  const q = plain(query)
  if (!q) return verbs
  const score = (v: VerbInfo) => {
    const inf = plain(v.inf)
    if (inf === q) return 0
    if (inf.startsWith(q)) return 1
    if (plain(v.meaning).split(/[^\p{L}’']+/u).some(w => w.startsWith(q))) return 2
    return [...v.forms].some(f => plain(f).startsWith(q)) ? 3 : 9
  }
  return verbs.map(v => [score(v), v] as const).filter(([s]) => s < 9).sort((a, b) => a[0] - b[0]).map(([, v]) => v)
}
