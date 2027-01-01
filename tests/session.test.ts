import { expect, test } from 'vitest'
import { makeCatalog } from '../src/content/index.ts'
import { emptyProgress } from '../src/core/progress.ts'
import { introduce, introduceGaps, rate } from '../src/core/schedule.ts'
import { apart, grammarSession, isProduction, keyOf, phraseSession, portionOf, requeue, reviewSession, wordSession, type Ctx, type Exercise } from '../src/core/session.ts'

import { makeBlock } from './fixtures.ts'

const b = makeBlock()
const cat = makeCatalog([b])
let seed = 1
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const ctx = (over: Partial<Ctx> = {}): Ctx => ({ hideVulgar: false, random, ...over })
const typesFor = (s: Exercise[], id: string) => s.filter(e => 'itemId' in e && e.itemId === id).map(e => e.type)

test('each word is met, chosen, typed, heard and said, in that order', () => {
  for (const g of [0, 1, 2, 3] as const) {
    const ids = b.words.slice(g * 5, g * 5 + 5).map(w => w.id)
    const s = wordSession(b, g, ctx())
    expect(s).toHaveLength(25)
    for (const id of ids) expect(typesFor(s, id)).toEqual(['meet', 'choose', 'type', 'listen', 'say'])
  }
})
test('words are interleaved', () => {
  const s = wordSession(b, 0, ctx())
  const meets = s.findIndex(e => e.type === 'choose')
  expect(meets).toBeGreaterThan(1)
})
test('choices are four different meanings including the right one', () => {
  for (const e of wordSession(b, 1, ctx())) {
    if (e.type !== 'choose') continue
    expect(new Set(e.options).size).toBe(4)
    expect(e.options).toContain(cat.items.get(e.itemId)!.meaning)
  }
})
test('at least half of the practice is production', () => {
  const c = ctx()
  const all = [...[0, 1, 2, 3].flatMap(g => wordSession(b, g as 0, c)), ...grammarSession(b, c), ...phraseSession(b, c)].filter(e => e.type !== 'meet')
  expect(all.filter(isProduction).length / all.length).toBeGreaterThanOrEqual(0.5)
})
test('vulgar items are only recognised, and can be hidden', () => {
  expect(typesFor(phraseSession(b, ctx()), 't01-slang-1')).toEqual(['meet', 'read'])
  expect(typesFor(phraseSession(b, ctx({ hideVulgar: true })), 't01-slang-1')).toEqual([])
})
test('review picks exercises by card', () => {
  const now = new Date(2026, 0, 10)
  const next = new Date(2026, 0, 12)
  let p = introduce(emptyProgress(), ['t01-word-0'], now, {}, cat)
  p = introduceGaps(p, ['t01-g-0'], now)
  expect(reviewSession(p, next, cat).map(e => e.type).sort()).toEqual(['gap', 'type'])
  const after = rate(rate(p, 't01-word-0:prod', 'good', next), 't01-word-0:rec', 'easy', new Date(2026, 0, 13))
  const far = new Date(2027, 0, 1)
  expect(reviewSession(after, far, cat).map(e => e.type)).toContain('say')
})
test('lesson rounds never ask the same word twice in a row, nor with one word between', () => {
  for (let i = 0; i < 200; i++) {
    const ids = wordSession(b, 1, ctx()).filter(e => e.type !== 'meet' && e.type !== 'choose').map(e => (e as { itemId: string }).itemId)
    ids.forEach((id, n) => expect([ids[n + 1], ids[n + 2]]).not.toContain(id))
  }
})
test('the word just asked gives way to the next other one', () => {
  const say = (itemId: string): Exercise => ({ type: 'say', itemId })
  const hear = (itemId: string): Exercise => ({ type: 'listen', itemId })
  expect(apart([hear('x'), hear('y'), say('z')], say('x'))).toEqual([hear('y'), hear('x'), say('z')])
  expect(apart([hear('y'), hear('x')], say('x'))).toEqual([hear('y'), hear('x')])
  expect(apart([hear('x')], say('x'))).toEqual([hear('x')])
})
test('reviews come in portions, and a small rest joins the last one', () => {
  expect([0, 7, 25, 26, 90].map(portionOf)).toEqual([0, 7, 25, 20, 20])
})
test('exercises know which card they rate', () => {
  expect(keyOf({ type: 'say', itemId: 'x' })).toBe('x:prod')
  expect(keyOf({ type: 'listen', itemId: 'x' })).toBe('x:rec')
  expect(keyOf({ type: 'gap', gapId: 'g' })).toBe('g:prod')
})
test('a failed exercise returns at the end', () => {
  const e: Exercise = { type: 'say', itemId: 'x' }
  expect(requeue([{ type: 'gap', gapId: 'g' }], e)).toEqual([{ type: 'gap', gapId: 'g' }, e])
})
