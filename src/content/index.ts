import { allForms } from '../core/conjugate.ts'
import { b01 } from './blocks/b01.ts'
import { b02 } from './blocks/b02.ts'
import { b03 } from './blocks/b03.ts'
import { b04 } from './blocks/b04.ts'
import { b05 } from './blocks/b05.ts'
import { b06 } from './blocks/b06.ts'
import { b07 } from './blocks/b07.ts'
import { b08 } from './blocks/b08.ts'
import { b09 } from './blocks/b09.ts'
import { b10 } from './blocks/b10.ts'
import { b11 } from './blocks/b11.ts'
import { b12 } from './blocks/b12.ts'
import { b13 } from './blocks/b13.ts'
import { b14 } from './blocks/b14.ts'
import { b15 } from './blocks/b15.ts'
import { b16 } from './blocks/b16.ts'
import { b17 } from './blocks/b17.ts'
import { b18 } from './blocks/b18.ts'
import { b19 } from './blocks/b19.ts'
import { b20 } from './blocks/b20.ts'
import { b21 } from './blocks/b21.ts'
import { b22 } from './blocks/b22.ts'
import { b23 } from './blocks/b23.ts'
import { b24 } from './blocks/b24.ts'
import { b25 } from './blocks/b25.ts'
import type { Block, Gap, Item } from './types.ts'
import { itemsOf } from './types.ts'
import { VERBS } from './verbs.ts'

export const BLOCKS: Block[] = [b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21, b22, b23, b24, b25]

export type Catalog = { blocks: Block[]; items: ReadonlyMap<string, Item>; gaps: ReadonlyMap<string, Gap> }
export const makeCatalog = (blocks: Block[]): Catalog => ({
  blocks,
  items: new Map(blocks.flatMap(b => itemsOf(b).map(i => [i.id, i] as const))),
  gaps: new Map(blocks.flatMap(b => b.grammar.gaps.map(g => [g.id, g] as const))),
})
export const CATALOG = makeCatalog(BLOCKS)
export const ITEMS = CATALOG.items
export const GAPS = CATALOG.gaps

const tokens = (s: string) => s.normalize('NFC').toLowerCase().match(/\p{L}+/gu) ?? []

/** Every Portuguese word the game contains: used to tell a typo from a different real word. */
export const KNOWN_FORMS: Set<string> = (() => {
  const known = allForms(VERBS)
  const add = (s: string) => tokens(s).forEach(t => known.add(t))
  for (const i of ITEMS.values()) [i.pt, i.example.pt, ...(i.alts ?? [])].forEach(add)
  for (const g of GAPS.values()) [g.text, g.answer, ...(g.alts ?? [])].forEach(add)
  for (const b of BLOCKS)
    for (const l of b.conversation) [l.who === 'them' ? l.pt : l.answer].forEach(add)
  for (const w of ['a', 'à', 'e', 'é', 'avó', 'avô', 'pode', 'pôde', 'por', 'pôr', 'esta', 'está', 'da', 'dá', 'de', 'dê', 'nos', 'nós', 'pais', 'país']) known.add(w)
  return known
})()
