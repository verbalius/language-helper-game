import { expect, test } from 'vitest'
import { checkAnswer } from '../src/core/answer.ts'
import { COURSE as PT } from '../src/courses/pt/index.ts'
import { COURSE as UK } from '../src/courses/uk/index.ts'
import { COURSE as EN } from '../src/courses/en/index.ts'
import type { Course } from '../src/content/course.ts'

/** Every text a learner may have to type. */
const answers = (c: Course) => c.blocks.flatMap(b => [
  ...b.words.map(w => w.text), ...b.phrases.map(p => p.text), ...b.slang.map(w => w.text), b.saying.text, ...b.grammar.gaps.map(g => g.answer),
  ...b.conversation.flatMap(l => ('answer' in l && l.answer ? [l.answer] : [])),
])
test.each([PT, UK, EN])('the $id keyboard can type every answer', course => {
  const keys = new Set([' ', ...course.keyboard.flat()])
  const all = answers(course)
  expect(all.length).toBeGreaterThan(500)
  expect(all.filter(a => checkAnswer([...a.toLowerCase()].filter(ch => keys.has(ch)).join(''), a, [], new Set(), course.answers).verdict !== 'correct')).toEqual([])
})
