import type { Block, Item } from '../content/types.ts'
import { choices } from './session.ts'
import { shuffle } from './shuffle.ts'

export const LEVELS = 5
/** One word from each block of a level. A second mistake ends the check, so that guessing doesn't help. */
export const QUESTIONS = 5
export const MISTAKES = 1
export type Question = { item: Item; options: string[] }

export const blocksOf = (blocks: Block[], level: number) => blocks.filter(b => b.level === level)

export const levelQuestions = (blocks: Block[], level: number, random: () => number): Question[] =>
  shuffle(blocksOf(blocks, level), random).slice(0, QUESTIONS).map(b => {
    const item = b.words[Math.floor(random() * b.words.length)]!
    return { item, options: choices(b, item, random) }
  })

export type Placement = { level: number; asked: number; mistakes: number; done: boolean }
export const START: Placement = { level: 1, asked: 0, mistakes: 0, done: false }
/** Moves up a level while the learner knows its words, and stops at the first one still to be learned. */
export function answered(p: Placement, right: boolean): Placement {
  const mistakes = p.mistakes + (right ? 0 : 1)
  if (mistakes > MISTAKES) return { ...p, mistakes, done: true }
  if (p.asked + 1 < QUESTIONS) return { ...p, asked: p.asked + 1, mistakes }
  return p.level === LEVELS ? { ...p, mistakes, done: true } : { ...START, level: p.level + 1 }
}
