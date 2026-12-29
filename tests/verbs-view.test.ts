import { expect, test } from 'vitest'
import { VERBS } from '../src/content/verbs.ts'
import { finishConversation, visibleTenses } from '../src/core/path.ts'
import { emptyProgress } from '../src/core/progress.ts'
import { makeCatalog } from '../src/content/index.ts'
import { searchVerbs } from '../src/core/verbs.ts'
import { makeBlock } from './fixtures.ts'

const blocks = [1, 2, 3].map(makeBlock)
blocks[0]!.grammar.tense = 'present'
blocks[2]!.grammar.tense = 'preterite'
const cat = makeCatalog(blocks)
const pass = (p: ReturnType<typeof emptyProgress>, i: number) => finishConversation(p, blocks[i]!, 5, 5, new Date(), cat).progress

test('tenses appear when their block opens', () => {
  const start = emptyProgress()
  expect(visibleTenses(start, blocks)).toEqual(['present'])
  expect(visibleTenses(pass(start, 0), blocks)).toEqual(['present'])
  expect(visibleTenses(pass(pass(start, 0), 1), blocks)).toEqual(['present', 'preterite'])
})
test('verbs are found by any form or meaning, without accents', () => {
  const find = (q: string) => searchVerbs(q, VERBS).map(v => v.inf)
  expect(find('fiz')).toContain('fazer')
  expect(find('por')).toContain('pôr')
  expect(find('Платити')).toEqual(['pagar'])
  expect(find('')).toHaveLength(VERBS.length)
  expect(find('zzz')).toEqual([])
})
