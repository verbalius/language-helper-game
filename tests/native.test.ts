import { afterEach, expect, test, vi } from 'vitest'
import { callsIn, nativeOf } from '../src/content/native.ts'
import type { Call } from '../src/content/types.ts'

const browser = (search: string, stored: Record<string, string> = {}) => {
  vi.stubGlobal('location', { search, pathname: '/uk/', hash: '#/x' })
  vi.stubGlobal('history', { state: null, replaceState: vi.fn() })
  vi.stubGlobal('localStorage', { getItem: (k: string) => stored[k] ?? null, setItem: (k: string, v: string) => { stored[k] = v } })
  return stored
}
afterEach(() => vi.unstubAllGlobals())

test('the address names the learner\'s language, which is then remembered', () => {
  const stored = browser('?native=en')
  expect(nativeOf(['pt', 'en'])).toBe('en')
  browser('', stored)
  expect(nativeOf(['pt', 'en'])).toBe('en')
})
test('a language the course is not explained in leaves the first one', () => {
  expect((browser('', { 'native-language': 'uk' }), nativeOf(['pt', 'en']))).toBe('pt')
  expect((browser('?native=xx'), nativeOf(['pt', 'en']))).toBe('pt')
  expect((browser(''), nativeOf(['uk', 'en']))).toBe('uk')
})
test('it works while storage is blocked', () => {
  browser('?native=en')
  vi.stubGlobal('localStorage', { getItem: () => { throw new Error('blocked') }, setItem: () => { throw new Error('blocked') } })
  expect(nativeOf(['pt', 'en'])).toBe('en')
})
test('a translation of the wrong length is refused', () => {
  const call: Call = { id: 'a', level: 1, title: '', intro: '', turns: [{ text: 'Hi', meaning: '' }] }
  expect(() => callsIn([call], { a: { title: '', intro: '', turns: [] } })).toThrow('0 translations for 1')
})
