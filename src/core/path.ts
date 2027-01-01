import { CATALOG, COURSE, type Catalog } from '../content/index.ts'
import type { Extra } from '../content/extra.ts'
import { itemsOf, type Block } from '../content/types.ts'
import { STEPS, type Progress, type Step } from './progress.ts'
import { introduce, introduceGaps, keysOf, KNOWN_DAYS } from './schedule.ts'

export const PASS_MARK = 0.8

export function blockStatus(p: Progress, id: number): 'done' | 'open' | 'locked' {
  if (p.blocks[id]?.completedAt) return 'done'
  return id <= (p.startBlock ?? 1) || p.blocks[id - 1]?.completedAt ? 'open' : 'locked'
}

/** Whether the letters can be passed over. */
export const canRead = (p: Progress) => (p.alphabet ?? 0) >= COURSE.letters.lessons.length || (p.lettersKnown ?? COURSE.letters.optional)

/** Where the learner is on the path. */
export function currentBlock(p: Progress, blocks: Block[]): Block {
  const open = blocks.filter(b => blockStatus(p, b.id) === 'open')
  return open.find(b => b.id >= (p.startBlock ?? 1)) ?? open[0] ?? blocks.at(-1)!
}

/** The step of a block to do next. */
export const nextStep = (p: Progress, id: number): Step => STEPS.find(s => !p.blocks[id]?.stepsDone.includes(s)) ?? 'conversation'

export const isLearned = (p: Progress, item: Block['words'][number]) => keysOf(item).some(k => p.cards[k])
/** Whether the learner said they know it, so it needs no practice in the lesson. */
export const isKnown = (p: Progress, item: Block['words'][number]) => keysOf(item).every(k => (p.cards[k]?.scheduled_days ?? 0) >= KNOWN_DAYS)
export const learnedCount = (p: Progress, block: Block) => block.words.filter(w => isLearned(p, w)).length

export function completeStep(p: Progress, id: number, step: Step): Progress {
  const state = p.blocks[id] ?? { stepsDone: [] }
  if (state.stepsDone.includes(step)) return p
  return { ...p, blocks: { ...p.blocks, [id]: { ...state, stepsDone: [...state.stepsDone, step] } } }
}

export function finishConversation(
  p: Progress, block: Block, correct: number, total: number, now: Date, cat: Catalog = CATALOG,
): { progress: Progress; passed: boolean } {
  if (correct / total < PASS_MARK) return { progress: p, passed: false }
  // Whatever the learner hasn't met yet was evidently known already.
  let next = introduce(p, itemsOf(block).map(i => i.id), now, { known: true }, cat)
  next = introduceGaps(next, block.grammar.gaps.map(g => g.id), now, { known: true })
  next = completeStep(next, block.id, 'conversation')
  const state = next.blocks[block.id]!
  const completedAt = state.completedAt ?? now.toISOString()
  return { progress: { ...next, blocks: { ...next.blocks, [block.id]: { ...state, completedAt } } }, passed: true }
}

/** Open once its block is finished, or was skipped at the start. */
export const extraOpen = (p: Progress, extra: Extra) => blockStatus(p, extra.after + 1) !== 'locked'
export const extraDone = (p: Progress, extra: Extra) => extra.gaps.every(g => p.cards[`${g.id}:prod`])

/** Tenses explained in the lessons the learner has finished or can open. */
export function visibleTenses(p: Progress, blocks: Block[], extras: Extra[] = []): string[] {
  const seen = new Set([...blocks.filter(b => blockStatus(p, b.id) !== 'locked').map(b => b.grammar), ...extras.filter(x => extraOpen(p, x))].map(l => l.tense))
  return COURSE.tenses.filter(t => seen.has(t))
}
