import { expect, test } from 'vitest'
import { makeCatalog } from '../src/content/index.ts'
import { blockStatus, completeStep, finishConversation, learnedCount } from '../src/core/path.ts'
import { emptyProgress } from '../src/core/progress.ts'
import { dueKeys, introduce, touchStreak } from '../src/core/schedule.ts'
import { makeBlock } from './fixtures.ts'

const b1 = makeBlock(1)
const cat = makeCatalog([b1, makeBlock(2)])
const now = new Date(2026, 0, 10, 12)

test('only the first block is open at the start', () => {
  expect(blockStatus(emptyProgress(), 1)).toBe('open')
  expect(blockStatus(emptyProgress(), 2)).toBe('locked')
})
test('80% passes and opens the next block', () => {
  const r = finishConversation(emptyProgress(), b1, 4, 5, now, cat)
  expect(r.passed).toBe(true)
  expect(blockStatus(r.progress, 1)).toBe('done')
  expect(blockStatus(r.progress, 2)).toBe('open')
})
test('60% does not pass', () => {
  const r = finishConversation(emptyProgress(), b1, 3, 5, now, cat)
  expect(r.passed).toBe(false)
  expect(blockStatus(r.progress, 1)).toBe('open')
  expect(Object.keys(r.progress.cards)).toEqual([])
})
test('skipping a block adds everything in it as already known', () => {
  const { progress } = finishConversation(emptyProgress(), b1, 5, 5, now, cat)
  expect(learnedCount(progress, b1)).toBe(20)
  expect(progress.cards['t01-g-9:prod']).toBeDefined()
  expect(progress.today.newCount).toBe(0)
  expect(dueKeys(progress, new Date(2026, 1, 8), cat)).toEqual([])
  expect(dueKeys(progress, new Date(2026, 1, 10), cat).length).toBeGreaterThan(50)
})
test('failing a finished block later keeps it finished', () => {
  const done = finishConversation(emptyProgress(), b1, 5, 5, now, cat).progress
  expect(blockStatus(finishConversation(done, b1, 0, 5, now, cat).progress, 1)).toBe('done')
})
test('steps are recorded once', () => {
  const p = completeStep(completeStep(emptyProgress(), 1, 'words'), 1, 'words')
  expect(p.blocks[1]).toEqual({ stepsDone: ['words'] })
})
test('counts learned words', () => {
  expect(learnedCount(introduce(emptyProgress(), ['t01-word-0', 't01-phrase-0'], now, {}, cat), b1)).toBe(1)
})
test('day count', () => {
  const at = (p: ReturnType<typeof emptyProgress>, ...d: [number, number, number, number, number]) => touchStreak(p, new Date(...d))
  const one = at(emptyProgress(), 2026, 0, 10, 23, 59)
  expect(one.streak.count).toBe(1)
  expect(at(one, 2026, 0, 10, 23, 59).streak.count).toBe(1)
  const two = at(one, 2026, 0, 11, 0, 1)
  expect(two.streak.count).toBe(2)
  expect(at(two, 2026, 0, 13, 9, 0).streak.count).toBe(1)
  expect(at(two, 2026, 0, 10, 9, 0).streak).toEqual(two.streak)
  expect(at(at(emptyProgress(), 2026, 1, 28, 9, 0), 2026, 2, 1, 9, 0).streak.count).toBe(2)
})
