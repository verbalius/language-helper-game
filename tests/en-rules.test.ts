import { expect, test } from 'vitest'
import { IN_UKRAINIAN } from '../src/courses/en/index.ts'
import { answers } from '../src/courses/en/answers.ts'
import { VERBS } from '../src/courses/en/verb-list.ts'
import { infoOf } from '../src/courses/en/verbs.ts'
import { LETTERS } from '../src/courses/en/letters.ts'

const plain = answers.plain!
const same = (a: string, b: string) => expect([a, plain(a)]).toEqual([a, plain(b)])
test('contractions count as their full forms, whatever the apostrophe', () => {
  same('I\'m tired', 'I am tired')
  same('We don‘t know', 'we do not know')
  same('I can’t', 'I cannot')
  same('They won’t come', 'They will not come')
  same('You’ve seen it', 'You have seen it')
  expect(plain('she’s')).not.toBe(plain('she is')) // It could also be "she has".
})
test('an article or "to" before a word is no mistake, but it stays when it is the word', () => {
  same('to buy', 'buy')
  same('the kettle', 'kettle')
  same('an umbrella', 'umbrella')
  expect(plain('to')).toBe('to')
  expect(plain('another')).toBe('another')
  expect(plain('today')).toBe('today')
})
test('verbs are conjugated with British forms', () => {
  const form = (inf: string, tense: string, i: number) => infoOf(VERBS.find(v => v.inf === inf)!, 'uk').table(tense)[i]!.form
  expect(form('go', 'present', 2)).toBe('goes')
  expect(form('go', 'past', 0)).toBe('went')
  expect(form('try', 'present', 2)).toBe('tries')
  expect(form('travel', 'continuous', 0)).toContain('travelling')
  expect(form('make', 'perfect', 2)).toContain('has made')
  expect(form('be', 'present', 0)).toBe('am')
})
test('every letter lesson has the same words in both languages', () => {
  const words = (n: 'uk' | 'pt') => LETTERS[n].lessons.map(l => l.letters.map(x => x.word))
  expect(words('pt')).toEqual(words('uk'))
})
test('the sample sentence has a recording', () => {
  const texts = IN_UKRAINIAN.blocks.flatMap(b => [b.saying.text, ...b.phrases.map(p => p.text)])
  expect(texts).toContain(IN_UKRAINIAN.sample)
})

test('verbs that describe a state have no continuous', () => {
  const rows = (inf: string) => infoOf({ inf, uk: '', pt: '' }, 'uk').table('continuous').length
  expect([rows('know'), rows('want'), rows('read')]).toEqual([0, 0, 5])
})
