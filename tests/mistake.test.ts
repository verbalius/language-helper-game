import { expect, test } from 'vitest'
import { difference, explain } from '../src/core/mistake.ts'
import { COURSE as PT } from '../src/courses/pt/index.ts'
import { COURSE as UK } from '../src/courses/uk/index.ts'

const teach = (c: typeof PT, words: Record<string, string> = {}) => (typed: string, ...answers: string[]) =>
  explain(typed, answers, { verbs: c.verbs, tenses: c.tenses, rules: c.answers, meaningOf: w => words[w] })
const pt = teach(PT, { copo: 'склянка' })
const uk = teach(UK)
const kind = (...a: Parameters<typeof pt>) => pt(...a)?.mistake.kind

test('nothing to explain for a right or an empty answer', () => {
  expect(pt('', 'café')).toBeUndefined()
  expect(pt('Café!', 'café')).toBeUndefined()
})
test('accents, articles, hyphens and order', () => {
  expect(kind('cafe', 'café')).toBe('accent')
  expect(kind('cafê', 'café')).toBe('otherAccent')
  expect(kind('mesa', 'a mesa')).toBe('noArticle')
  expect(kind('o mesa', 'a mesa')).toBe('otherArticle')
  expect(kind('diz me', 'diz-me')).toBe('spacing')
  expect(kind('eu pago desta vez', 'Pago eu desta vez.')).toBe('order')
})
test('missing and extra words are named', () => {
  expect(pt('Queria café', 'Queria um café.')?.mistake).toEqual({ kind: 'missing', words: 'um' })
  expect(pt('gosto muito de café', 'gosto de café')?.mistake).toEqual({ kind: 'extra', words: 'muito' })
})
test('another form of the right verb says which one it is', () => {
  expect(pt('bebe', 'bebes')?.mistake).toEqual({ kind: 'form', inf: 'beber', typed: 'ele, ela, você', wanted: 'tu' })
  expect(pt('bebi', 'bebo')?.mistake).toMatchObject({ kind: 'form', tenses: ['preterite', 'present'] })
  expect(pt('beber', 'bebo')?.mistake).toEqual({ kind: 'form', inf: 'beber', wanted: 'eu' })
  expect(pt('falamos', 'falámos')?.mistake).toMatchObject({ kind: 'form', tenses: ['present', 'preterite'] })
  expect(uk('читаєш', 'чита́ю')?.mistake).toMatchObject({ kind: 'form', typed: 'ти', wanted: 'я' })
})
test('another word, another ending, wrong letters, or nothing alike', () => {
  expect(pt('copo', 'conta')?.mistake).toEqual({ kind: 'word', word: 'copo', meaning: 'склянка' })
  expect(kind('cheia', 'cheio')).toBe('ending')
  expect(kind('esplenada', 'a esplanada')).toBe('spelling')
  expect(kind('xyz', 'conta')).toBe('other')
})
test('compares with the closest of several right answers', () => {
  expect(pt('a imperiel', 'o fino', 'a imperial')).toEqual({ expected: 'a imperial', mistake: { kind: 'ending' } })
})
test('marks only the letters that differ', () => {
  expect(difference('cafe', 'café')[0]).toEqual([{ text: 'caf', wrong: false }, { text: 'e', wrong: true }])
  expect(difference('кава', 'Ка́ва')[0]).toEqual([{ text: 'кава', wrong: false }])
  expect(difference('Bom dia', 'bom dia!')[0]).toEqual([{ text: 'Bom dia', wrong: false }])
})
