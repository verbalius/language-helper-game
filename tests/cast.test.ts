import { expect, test } from 'vitest'
import { CALL_VOICES, CAST, WORD_VOICES, talkVoices } from '../scripts/cast.ts'
import { SPEAKER, plain } from '../scripts/speaker.ts'
import { CALLS, COURSE, EXTRAS } from '../src/content/index.ts'
import { BLOCKS } from '../src/content/index.ts'
import { scriptsOf } from '../src/content/types.ts'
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
const WOMEN = ['F07', 'tugao', 'voice3', 'pokka-pt', 'pokka-uk', 'pokka-en']
const MEN = ['voice4', 'pokka-pt-man', 'pokka-uk-man', 'pokka-en-man']
test('a line that shows who is speaking is said by a woman or a man to match', () => {
  const said = new Map(spokenTexts(BLOCKS, EXTRAS).map(t => [plain(t), voiceOf(t)]))
  const { woman, man } = SPEAKER[COURSE.id]
  expect(woman.filter(t => said.get(t) !== WORD_VOICES[0])).toEqual([])
  expect(man.filter(t => said.get(t) !== WORD_VOICES[1])).toEqual([])
})
test('in every phone call a woman talks with a man, each in one voice', () => {
  expect(Object.keys(CALL_VOICES)).toEqual(CALLS.map(c => c.id))
  for (const c of CALLS) {
    const turns = scriptsOf(c).flatMap(s => s.turns)
    const callers = new Set(turns.map(t => voiceOf(t.text)))
    const learners = new Set(turns.flatMap(t => (t.reply ? [voiceOf(t.reply.answer)] : [])))
    expect([c.id, [...callers], [...learners]]).toEqual([c.id, [CALL_VOICES[c.id]![0]], [CALL_VOICES[c.id]![1]]])
    const pair = [...callers, ...learners]
    expect([c.id, pair.filter(v => WOMEN.includes(v)).length, pair.filter(v => MEN.includes(v)).length]).toEqual([c.id, 1, 1])
  }
})
test('in every conversation a woman talks with a man, each in one voice', () => {
  for (const b of BLOCKS) {
    const of = (who: 'them' | 'you') => [...new Set(b.conversation.filter(l => l.who === who).map(l => voiceOf(l.who === 'them' ? l.text : l.answer)))]
    const { them, you } = talkVoices(b.id)
    expect([b.id, of('them'), of('you')]).toEqual([b.id, [them], [you]])
    expect([them, you].filter(v => WOMEN.includes(v)).length).toBe(1)
  }
})
test('no text is shared with a call, which could give it a second voice', () => {
  const calls = CALLS.flatMap(c => callTexts([c]))
  expect(new Set(calls).size).toBe(calls.length)
  const blocks = new Set(spokenTexts(BLOCKS, EXTRAS))
  expect(calls.filter(t => blocks.has(t))).toEqual([])
})
