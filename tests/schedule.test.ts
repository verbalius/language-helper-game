import { expect, test } from 'vitest'
import { makeCatalog } from '../src/content/index.ts'
import { emptyProgress, localDay } from '../src/core/progress.ts'
import { dueKeys, introduce, introduceGaps, newLeftToday, rate } from '../src/core/schedule.ts'
import { makeBlock } from './fixtures.ts'

const cat = makeCatalog([makeBlock(1), makeBlock(2)])
const now = new Date(2026, 0, 10, 12)
const later = (days: number, h = 12) => new Date(2026, 0, 10 + days, h)
const W = 't01-word-0'

test('introducing makes two cards, due from the next local day, and counts once', () => {
  const p = introduce(emptyProgress(), [W], now, {}, cat)
  expect(Object.keys(p.cards).sort()).toEqual([`${W}:prod`, `${W}:rec`])
  expect(p.today).toEqual({ day: '2026-01-10', newCount: 1 })
  expect(dueKeys(p, new Date(2026, 0, 10, 23, 59), cat)).toEqual([])
  expect(dueKeys(p, new Date(2026, 0, 11, 0, 0), cat)).toEqual([`${W}:prod`])
})
test('introducing twice changes nothing', () => {
  const p = introduce(emptyProgress(), [W], now, {}, cat)
  const again = introduce(p, [W], later(3), {}, cat)
  expect(again.cards).toEqual(p.cards)
  expect(again.today.newCount).toBe(0)
})
test('known items come back in 30 days and are not counted', () => {
  const p = introduce(emptyProgress(), [W], now, { known: true }, cat)
  expect(newLeftToday(p, now)).toBe(15)
  expect(dueKeys(p, later(29), cat)).toEqual([])
  expect(dueKeys(p, later(30), cat)).toHaveLength(1)
})
test('gap sentences do not use up the daily limit', () => {
  const p = introduceGaps(emptyProgress(), ['t01-g-0', 't01-g-1'], now)
  expect(newLeftToday(p, now)).toBe(15)
  expect(dueKeys(p, later(1), cat)).toEqual(['t01-g-0:prod', 't01-g-1:prod'])
})
test('better ratings wait longer', () => {
  const p = introduce(emptyProgress(), [W], now, {}, cat)
  const due = (r: 'again' | 'good' | 'easy') => Date.parse(rate(p, `${W}:prod`, r, later(1)).cards[`${W}:prod`]!.due)
  expect(due('again')).toBeLessThan(due('good'))
  expect(due('good')).toBeLessThan(due('easy'))
})
test('rating does not change the value passed in', () => {
  const p = introduce(emptyProgress(), [W], now, {}, cat)
  const before = structuredClone(p)
  rate(p, `${W}:prod`, 'good', later(1))
  expect(p).toEqual(before)
})
test('the daily limit runs out, never goes negative, and resets at local midnight', () => {
  const ids = [...cat.items.keys()].filter(i => i.includes('word'))
  const p15 = introduce(emptyProgress(), ids.slice(0, 15), now, {}, cat)
  expect(newLeftToday(p15, now)).toBe(0)
  const p17 = introduce(p15, ids.slice(15, 17), now, {}, cat)
  expect(newLeftToday(p17, now)).toBe(0)
  expect(newLeftToday(p17, new Date(2026, 0, 11, 0, 1))).toBe(15)
  expect(newLeftToday(p17, new Date(2026, 0, 9, 23))).toBe(0)
  expect(newLeftToday(p17, new Date(2025, 0, 1))).toBe(15)
})
test('hiding vulgar items is reversible, and they are only for recognition', () => {
  const p = introduce(emptyProgress(), ['t01-slang-1'], now, {}, cat)
  expect(dueKeys(p, later(2), cat)).toEqual(['t01-slang-1:rec'])
  const hidden = { ...p, settings: { ...p.settings, hideVulgar: true } }
  expect(dueKeys(hidden, later(2), cat)).toEqual([])
})
test('cards whose content was removed are ignored', () => {
  const p = introduce(emptyProgress(), [W, 't02-word-0'], now, {}, cat)
  expect(dueKeys(p, later(2), makeCatalog([makeBlock(2)]))).toEqual(['t02-word-0:prod'])
})
test('a word comes back in one way a day: its other card waits until tomorrow', () => {
  const p = introduce(emptyProgress(), [W, 't01-word-1'], now, {}, cat)
  const after = rate(p, `${W}:prod`, 'good', later(1))
  expect(dueKeys(after, later(1, 23), cat)).toEqual(['t01-word-1:prod'])
  expect(dueKeys(after, later(2, 0), cat)).toContain(`${W}:rec`)
  // A forgotten card is due again tomorrow too, and then the one that has waited longer goes first.
  const forgotten = rate(p, `${W}:prod`, 'again', later(1))
  expect(dueKeys(forgotten, later(2), cat).filter(k => k.startsWith(W))).toEqual([`${W}:rec`])
})
test('localDay uses the local calendar', () => {
  expect(localDay(new Date(2026, 2, 5, 0, 1))).toBe('2026-03-05')
})
