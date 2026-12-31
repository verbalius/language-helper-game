import { expect, test } from 'vitest'
import { emptyProgress, type Progress } from '../src/core/progress.ts'
import { pack, unpack } from '../src/storage/carry.ts'

const learned = (cards: number): Progress => ({
  ...emptyProgress(), rev: 7, welcomed: true, blocks: { 1: { stepsDone: ['words'] } },
  cards: Object.fromEntries(Array.from({ length: cards }, (_, i) => [`b${1 + (i >> 5)}-${i}:${i % 2 ? 'prod' : 'rec'}`, {
    due: new Date(1.8e12 + i * 7654321).toISOString(), last_review: new Date(1.79e12 + i * 1234567).toISOString(),
    stability: 1 + Math.abs(Math.sin(i)) * 40, difficulty: 1 + Math.abs(Math.cos(i)) * 9, scheduled_days: i % 40, learning_steps: 0, reps: i % 9, lapses: i % 3, state: 2,
  }])),
})

test('progress in two courses survives the way through an address', async () => {
  const text = await pack({ course: 'en', native: 'uk', saves: { pt: learned(3), en: learned(50) } })
  expect(text).toMatch(/^[\w-]+$/)
  const back = (await unpack(text))!
  expect([back.course, back.native, Object.keys(back.saves)]).toEqual(['en', 'uk', ['pt', 'en']])
  expect(Object.keys(back.saves.en!.cards)).toHaveLength(50)
  expect(back.saves.en!.blocks).toEqual({ 1: { stepsDone: ['words'] } })
  expect(back.saves.en!.cards['b1-1:prod']!.stability).toBeCloseTo(learned(2).cards['b1-1:prod']!.stability, 2)
})

test('a whole course fits into an address', async () => {
  const text = await pack({ course: 'pt', native: 'uk', saves: { pt: learned(1000) } })
  expect(text.length).toBeLessThan(64_000)
})

test('damaged or foreign addresses bring nothing', async () => {
  expect(await unpack('not-an-address')).toBeUndefined()
  expect(await unpack('')).toBeUndefined()
  const bad = { ...learned(1), cards: { 'x:prod': { due: 'never' } } } as unknown as Progress
  const text = await pack({ course: 'pt', native: 'uk', saves: { pt: { ...bad, cards: { 'x:prod': { ...learned(1).cards['b1-0:rec']!, reps: -1 } } } } })
  expect((await unpack(text))!.saves).toEqual({})
})
