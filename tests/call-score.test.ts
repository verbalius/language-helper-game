import { expect, test } from 'vitest'
import type { Call } from '../src/content/types.ts'
import { nextScript, passedScripts, recordCall, toPass } from '../src/core/calls.ts'
import { emptyProgress } from '../src/core/progress.ts'

const turns = [...Array.from({ length: 5 }, (_, n) => ({ text: `t${n}`, meaning: '', reply: { answer: 'a', meaning: '', wrong: ['b', 'c'] as [string, string] } })), { text: 'end', meaning: '' }]
const call: Call = { id: 'shop', level: 1, title: '', intro: '', turns, more: [{ turns }, { turns }] }
const p0 = emptyProgress()

test('a script is passed with four lines of five', () => {
  expect(toPass(5)).toBe(4)
  expect(toPass(4)).toBe(4)
  const p = recordCall(p0, call, 'choose', 1, 3)
  expect(passedScripts(p, call, 'choose')).toEqual([false, false, false])
  expect(passedScripts(recordCall(p, call, 'choose', 1, 4), call, 'choose')).toEqual([false, true, false])
})
test('a worse result later takes nothing away, and the levels are apart', () => {
  const p = recordCall(recordCall(p0, call, 'write', 2, 5), call, 'write', 2, 0)
  expect(passedScripts(p, call, 'write')).toEqual([false, false, true])
  expect(passedScripts(p, call, 'choose')).toEqual([false, false, false])
  expect(p.calls!['shop.write']).toBe(5)
})
test('a result from before scripts were counted goes to the first one, also after the next call', () => {
  const old = { ...p0, calls: { shop: 4 } }
  expect(passedScripts(old, call, 'choose')).toEqual([true, false, false])
  expect(passedScripts(recordCall(old, call, 'choose', 1, 5), call, 'choose')).toEqual([true, true, false])
})
test('the next script is one not passed yet, another than the last', () => {
  expect(nextScript(p0, call, undefined)).toBe(0)
  expect(nextScript(p0, call, 0)).toBe(1)
  let p = recordCall(p0, call, 'choose', 0, 5)
  expect(nextScript(p, call, undefined)).toBe(1)
  p = recordCall(p, call, 'choose', 1, 5)
  expect(nextScript(p, call, 1)).toBe(2)
  p = recordCall(p, call, 'choose', 2, 5)
  p = recordCall(p, call, 'write', 0, 5)
  expect(nextScript(p, call, 2)).toBe(1)
  for (const s of [1, 2]) p = recordCall(p, call, 'write', s, 5)
  expect(nextScript(p, call, 2)).toBe(0)
  expect(nextScript(p, call, undefined, () => 0.99)).toBe(2)
})
