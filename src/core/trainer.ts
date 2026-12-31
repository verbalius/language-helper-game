import { COURSE, VERBS, verbOf } from '../content/index.ts'
import type { VerbInfo } from '../content/course.ts'
import type { Block } from '../content/types.ts'
import { blockStatus } from './path.ts'
import type { Progress } from './progress.ts'
import type { Exercise } from './session.ts'
import { shuffle } from './shuffle.ts'

export const ROUND = 10
/** Always practised: the commonest verbs open every list. */
const CORE = 12

/** The commonest verbs and those of the blocks the learner has reached. */
export function verbsMet(p: Progress, blocks: Block[]): VerbInfo[] {
  const met = new Set(blocks.filter(b => blockStatus(p, b.id) !== 'locked').flatMap(b => b.words.map(verbOf)))
  return VERBS.filter((v, i) => (i < CORE || met.has(v)) && !COURSE.trainer.skip.includes(v.inf))
}

const persons = (person: string) => person.replace(/\s*\(.*\)/, '').split(', ')

/** Random forms: every verb once and the tenses in equal shares. */
export function trainerSession(verbs: VerbInfo[], tenses: readonly string[], random: () => number): Exercise[] {
  const order = shuffle([...tenses], random)
  const left = shuffle(verbs, random)
  const session: Exercise[] = []
  for (let i = 0; session.length < ROUND && i < ROUND * 2; i++) {
    const tense = order[i % order.length]!
    const at = left.findIndex(v => v.table(tense).length)
    if (at === -1) continue
    const [verb] = left.splice(at, 1)
    const rows = verb!.table(tense)
    const row = Math.floor(random() * rows.length)
    const who = persons(rows[row]!.person)
    session.push({ type: 'verb', inf: verb!.inf, tense, row, who: who[Math.floor(random() * who.length)]! })
  }
  return session
}
