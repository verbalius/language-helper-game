import { expect, test } from 'vitest'
import { checkAnswer } from '../src/core/answer.ts'

const known = new Set(['avó', 'avô', 'falamos', 'falámos'])
const v = (i: string, e: string, alts: string[] = []) => checkAnswer(i, e, alts, known).verdict

test('ignores case, spacing and final punctuation', () => {
  expect(v('  Bom   DIA! ', 'bom dia')).toBe('correct')
  expect(v('tudo bem', 'Tudo bem?')).toBe('correct')
})
test('accepts a missing accent with a correction', () => {
  expect(v('cafe', 'café')).toBe('accent')
  expect(v('avo', 'avó')).toBe('accent')
})
test('rejects an accent that makes another word or tense', () => {
  expect(v('avô', 'avó')).toBe('wrong')
  expect(v('falamos', 'falámos')).toBe('wrong')
})
test('accepts decomposed accents', () => {
  expect(v('cafe\u0301', 'café')).toBe('correct')
})
test('accepts a missing article but not a wrong one', () => {
  expect(v('mesa', 'a mesa')).toBe('article')
  expect(v('o mesa', 'a mesa')).toBe('wrong')
  expect(v('ténis', 'as sapatilhas', ['os ténis'])).toBe('article')
})
test('rejects a missing hyphen and empty input', () => {
  expect(v('diz me', 'diz-me')).toBe('wrong')
  expect(v('', 'café')).toBe('wrong')
  expect(v('  ', 'café')).toBe('wrong')
})
test('reports the alternative that matched', () => {
  expect(checkAnswer('os tenis', 'as sapatilhas', ['os ténis'], known)).toEqual({ verdict: 'accent', expected: 'os ténis' })
})
