import { shuffle } from './shuffle.ts'
import { CATALOG, type Catalog } from '../content/index.ts'
import type { Extra } from '../content/extra.ts'
import type { Block, Item } from '../content/types.ts'
import type { CardKey, Progress } from './progress.ts'
import { dueKeys } from './schedule.ts'

export type Exercise =
  | { type: 'meet'; itemId: string }
  | { type: 'choose'; itemId: string; options: string[] }
  | { type: 'type' | 'say' | 'listen' | 'read'; itemId: string }
  | { type: 'gap'; gapId: string; /** The tense the lesson is about. */ tense?: string }
  /** A form from the verb's table. Practice only: it gets no card. */
  | { type: 'verb'; inf: string; tense: string; row: number; who: string }
export type Ctx = { hideVulgar: boolean; random: () => number }

/** Longer texts are said aloud; typing them on a phone tests patience, not the language. */
const MAX_TYPED = 30
const typeable = (i: Item) => i.text.length <= MAX_TYPED


export function choices(block: Block, word: Item, random: () => number): string[] {
  const others = shuffle(block.words.filter(w => w.meaning !== word.meaning), random)
  const samePos = others.filter(w => w.pos === word.pos)
  const wrong = [...new Set([...samePos, ...others].map(w => w.meaning))].slice(0, 3)
  return shuffle([word.meaning, ...wrong], random)
}

/** Shuffled so that what was just practised does not open the next round. */
function roundAfter(last: readonly Item[], items: readonly Item[], random: () => number): Item[] {
  const fresh = shuffle(items.filter(i => !last.includes(i)), random)
  return [...fresh.slice(0, 2), ...shuffle([...fresh.slice(2), ...items.filter(i => last.includes(i))], random)]
}

export function wordSession(block: Block, group: 0 | 1 | 2 | 3, ctx: Ctx): Exercise[] {
  const words = block.words.slice(group * 5, group * 5 + 5)
  const intro = [words.slice(0, 2), words.slice(2)].flatMap(part => [
    ...part.map((w): Exercise => ({ type: 'meet', itemId: w.id })),
    ...part.map((w): Exercise => ({ type: 'choose', itemId: w.id, options: choices(block, w, ctx.random) })),
  ])
  let last = words.slice(-2)
  const round = (type: 'type' | 'listen' | 'say') => {
    const order = roundAfter(last, words, ctx.random)
    last = order.slice(-2)
    return order.map((w): Exercise => ({ type, itemId: w.id }))
  }
  return [...intro, ...round('type'), ...round('listen'), ...round('say')]
}

export const grammarSession = (block: Block, ctx: Ctx): Exercise[] =>
  shuffle(block.grammar.gaps, ctx.random).map(g => ({ type: 'gap', gapId: g.id }))

/** In order, as the sentences may tell a story. */
export const extraSession = ({ gaps, tense }: Extra): Exercise[] => gaps.map(g => ({ type: 'gap', gapId: g.id, tense }))

export function phraseSession(block: Block, ctx: Ctx): Exercise[] {
  const items = [...block.phrases, block.saying, ...block.slang].filter(i => !(ctx.hideVulgar && i.label === 'vulgar'))
  const practice = (i: Item): Exercise => {
    if (i.label === 'vulgar') return { type: 'read', itemId: i.id }
    return { type: i.kind === 'phrase' && typeable(i) ? 'type' : 'say', itemId: i.id }
  }
  return [...items.map((i): Exercise => ({ type: 'meet', itemId: i.id })), ...roundAfter(items.slice(-2), items, ctx.random).map(practice)]
}

/** Cards in one go: a few minutes, so that a pile after a break does not put anyone off. */
const REVIEW_SIZE = 20
/** How many of the due cards to take now. A few left over would not be worth another round. */
export const portionOf = (due: number) => (due <= REVIEW_SIZE + 5 ? due : REVIEW_SIZE)
const SECONDS_A_CARD = 12
export const reviewMinutes = (cards: number) => Math.max(1, Math.round((cards * SECONDS_A_CARD) / 60))

export function reviewSession(p: Progress, now: Date, cat: Catalog = CATALOG): Exercise[] {
  const due = dueKeys(p, now, cat)
  return due.slice(0, portionOf(due.length)).map((key): Exercise => {
    const id = key.slice(0, key.lastIndexOf(':'))
    const item = cat.items.get(id)
    if (!item) return { type: 'gap', gapId: id }
    if (key.endsWith(':rec')) return { type: typeable(item) ? 'listen' : 'read', itemId: id }
    return { type: typeable(item) && p.cards[key]!.reps % 2 === 1 ? 'type' : 'say', itemId: id }
  })
}

const wordOf = (e: Exercise) => (e.type === 'gap' ? e.gapId : e.type === 'verb' ? e.inf : e.itemId)
/** Lets another word go first when the next exercise is about the one just done. */
export function apart(queue: Exercise[], done: Exercise): Exercise[] {
  const i = queue.findIndex(e => wordOf(e) !== wordOf(done))
  return i > 0 ? [queue[i]!, ...queue.filter((_, n) => n !== i)] : queue
}
export const requeue = (queue: Exercise[], failed: Exercise): Exercise[] => [...queue, failed]
export const isProduction = (e: Exercise) => e.type === 'type' || e.type === 'say' || e.type === 'gap'
export const keyOf = (e: Exercise): CardKey =>
  e.type === 'gap' ? `${e.gapId}:prod` : e.type === 'verb' ? `${e.inf}/${e.tense}/${e.row}:prod` : e.type === 'listen' || e.type === 'read' ? `${e.itemId}:rec` : `${e.itemId}:prod`
