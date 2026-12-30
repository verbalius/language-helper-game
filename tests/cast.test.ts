import { expect, test } from 'vitest'
import { CALL_VOICES, CAST, WORD_VOICES } from '../scripts/cast.ts'
import { CALLS } from '../src/content/index.ts'
import { BLOCKS } from '../src/content/index.ts'
import { audioName, callTexts, spokenTexts } from '../src/speech/audio.ts'

const voiceOf = (text: string) => CAST[audioName(text)]!.voice

test('the words are shared evenly between the voices', () => {
  const texts = spokenTexts(BLOCKS)
  for (const v of WORD_VOICES) {
    const share = texts.filter(t => voiceOf(t) === v).length / texts.length
    expect(share).toBeGreaterThan(0.47)
    expect(share).toBeLessThan(0.53)
  }
})
const WOMEN = ['F07', 'tugao', 'voice3', 'omni']
const MEN = ['M02', 'voice4', 'omni-man']
test('in every phone call a woman talks with a man, each in one voice', () => {
  expect(Object.keys(CALL_VOICES)).toEqual(CALLS.map(c => c.id))
  for (const c of CALLS) {
    const callers = new Set(c.turns.map(t => voiceOf(t.text)))
    const learners = new Set(c.turns.flatMap(t => (t.reply ? [voiceOf(t.reply.answer)] : [])))
    expect([c.id, [...callers], [...learners]]).toEqual([c.id, [CALL_VOICES[c.id]![0]], [CALL_VOICES[c.id]![1]]])
    const pair = [...callers, ...learners]
    expect([c.id, pair.filter(v => WOMEN.includes(v)).length, pair.filter(v => MEN.includes(v)).length]).toEqual([c.id, 1, 1])
  }
})
test('no text is shared with a call, which could give it a second voice', () => {
  const calls = CALLS.flatMap(c => callTexts([c]))
  expect(new Set(calls).size).toBe(calls.length)
  const blocks = new Set(spokenTexts(BLOCKS))
  expect(calls.filter(t => blocks.has(t))).toEqual([])
})
