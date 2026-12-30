import { expect, test } from 'vitest'
import { BLOCKS } from '../src/content/index.ts'
import { merge } from '../src/core/merge.ts'
import { blockStatus, canRead, currentBlock } from '../src/core/path.ts'
import { answered, levelQuestions, START, type Placement } from '../src/core/placement.ts'
import { emptyProgress, isNew } from '../src/core/progress.ts'
import { makeBackup, readBackup } from '../src/storage/backup.ts'
import { LESSONS } from '../src/courses/pt/letters.ts'

const play = (answers: boolean[]) => answers.reduce<Placement>((p, right) => (p.done ? p : answered(p, right)), START)
const all = (n: number) => new Array<boolean>(n).fill(true)

test('the check climbs while words are known and stops at the second mistake in a level', () => {
  expect(play([false, false])).toMatchObject({ level: 1, done: true })
  expect(play([...all(4), false])).toMatchObject({ level: 2, done: false })
  expect(play([...all(10), true, false, false])).toMatchObject({ level: 3, done: true })
  expect(play(all(25))).toMatchObject({ level: 5, done: true, mistakes: 0 })
})
test('each level asks one word from each of its blocks, with four different options', () => {
  for (let level = 1; level <= 5; level++) {
    const questions = levelQuestions(BLOCKS, level, Math.random)
    expect(new Set(questions.map(q => q.item.id)).size).toBe(5)
    for (const q of questions) {
      expect(new Set(q.options).size).toBe(4)
      expect(q.options).toContain(q.item.meaning)
    }
  }
})
test('starting further on opens the earlier blocks without calling them finished', () => {
  const p = { ...emptyProgress(), startBlock: 11 }
  expect([1, 10, 11, 12].map(id => blockStatus(p, id))).toEqual(['open', 'open', 'open', 'locked'])
  expect(currentBlock(p, BLOCKS).id).toBe(11)
  expect(currentBlock({ ...p, blocks: { 11: { stepsDone: [], completedAt: new Date().toISOString() } } }, BLOCKS).id).toBe(12)
})
test('letters are offered only to those who asked for them, or who need another alphabet', () => {
  expect(canRead(emptyProgress())).toBe(true)
  expect(canRead({ ...emptyProgress(), lettersKnown: false })).toBe(false)
  expect(canRead({ ...emptyProgress(), lettersKnown: false, alphabet: LESSONS.length })).toBe(true)
})
test('the first choices survive a backup and joining with another device', () => {
  const p = { ...emptyProgress(), welcomed: true, lettersKnown: true, startBlock: 6 }
  expect(isNew(emptyProgress())).toBe(true)
  expect(isNew(p)).toBe(false)
  expect(readBackup(makeBackup(p))).toEqual({ ok: true, progress: p })
  expect(merge(emptyProgress(), p)).toMatchObject({ welcomed: true, lettersKnown: true, startBlock: 6 })
})
test('every Portuguese letter stands in its example word', () => {
  for (const { letters } of LESSONS)
    for (const l of letters) expect(l.letter.split(', ').some(x => l.word.includes(x.replaceAll('-', '')))).toBe(true)
})
