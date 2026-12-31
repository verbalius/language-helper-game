import { COURSE } from '#course'
import type { Extra } from './extra.ts'
import type { Block, Gap, Item } from './types.ts'
import { itemsOf } from './types.ts'

export { COURSE }
export const { blocks: BLOCKS, calls: CALLS, extras: EXTRAS, verbs: VERBS } = COURSE

export type Catalog = { blocks: Block[]; items: ReadonlyMap<string, Item>; gaps: ReadonlyMap<string, Gap> }
export const makeCatalog = (blocks: Block[], extras: Extra[] = []): Catalog => ({
  blocks,
  items: new Map(blocks.flatMap(b => itemsOf(b).map(i => [i.id, i] as const))),
  gaps: new Map([...blocks.map(b => b.grammar), ...extras].flatMap(l => l.gaps.map(g => [g.id, g] as const))),
})
export const CATALOG = makeCatalog(BLOCKS, EXTRAS)
export const ITEMS = CATALOG.items
export const GAPS = CATALOG.gaps

const plain = COURSE.answers.plain ?? ((s: string) => s)
const tokens = (s: string) => plain(s.normalize('NFC')).toLowerCase().match(/\p{L}+/gu) ?? []

/** Every word of the language taught that the game contains: used to tell a typo from a different real word. */
export const KNOWN_FORMS: Set<string> = (() => {
  const known = new Set([...VERBS.flatMap(v => [...v.forms]), ...COURSE.moreForms])
  const add = (s: string) => tokens(s).forEach(t => known.add(t))
  for (const i of ITEMS.values()) [i.text, i.example.text, ...(i.alts ?? [])].forEach(add)
  for (const g of GAPS.values()) [g.text, g.answer, ...(g.alts ?? [])].forEach(add)
  for (const b of BLOCKS)
    for (const l of b.conversation) [l.who === 'them' ? l.text : l.answer].forEach(add)
  return known
})()

export const verbOf = (item: Item) =>
  item.pos === 'verb' ? VERBS.find(v => v.inf === item.text.split(' ')[0]!.replace(/-se$/, '')) : undefined
