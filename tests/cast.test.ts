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
test('every phone call keeps the one voice chosen for it', () => {
  expect(Object.keys(CALL_VOICES)).toEqual(CALLS.map(c => c.id))
  for (const c of CALLS) expect([c.id, [...new Set(callTexts([c]).map(voiceOf))]]).toEqual([c.id, [CALL_VOICES[c.id]]])
})
test('no text is shared with a call, which could give it a second voice', () => {
  const calls = CALLS.flatMap(c => callTexts([c]))
  expect(new Set(calls).size).toBe(calls.length)
  const blocks = new Set(spokenTexts(BLOCKS))
  expect(calls.filter(t => blocks.has(t))).toEqual([])
})
