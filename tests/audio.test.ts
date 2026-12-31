import { existsSync, readdirSync, statSync } from 'node:fs'
import { afterEach, expect, test, vi } from 'vitest'
import { CALLS, COURSE } from '../src/content/index.ts'
import { BLOCKS, EXTRAS } from '../src/content/index.ts'
import { audioName, letterWords, spokenTexts, callTexts, spokenGap } from '../src/speech/audio.ts'
import { setSound, speak, stopSpeaking } from '../src/speech/speak.ts'
import { makeBlock } from './fixtures.ts'

afterEach(() => { vi.unstubAllGlobals(); setSound('recorded') })
const file = (text: string) => `public-pt/audio/${audioName(text)}.webm`

test('everything the game says is listed: items, examples, full sentences and both sides of a talk', () => {
  const b = makeBlock()
  const texts = spokenTexts([b])
  for (const t of [b.words[0]!.text, b.saying.text, b.words[0]!.example.text, 'Eu falo 3.', 'Frase 1.', 'resposta 5']) expect(texts).toContain(t)
  expect(new Set(texts).size).toBe(texts.length)
})
test('every text has its own recording, and none is left over', () => {
  const texts = [...new Set([...spokenTexts(BLOCKS, EXTRAS), ...callTexts(CALLS), ...letterWords(COURSE.letters.lessons)])]
  expect(texts.filter(t => !existsSync(file(t)) || statSync(file(t)).size < 1000)).toEqual([])
  expect(new Set(texts.map(audioName)).size).toBe(texts.length)
  expect(readdirSync('public-pt/audio').filter(f => f.endsWith('.webm'))).toHaveLength(texts.length)
})
test('speaking plays that recording and stops the previous one', () => {
  const log: string[] = []
  vi.stubGlobal('Audio', class {
    src: string
    constructor(src: string) { this.src = src }
    play() { log.push(`play ${this.src}`); return Promise.reject(new Error('autoplay blocked')) }
    pause() { log.push(`pause ${this.src}`) }
  })
  speak('só')
  speak('ainda')
  const [a, b] = ['só', 'ainda'].map(t => `${audioName(t)}.webm`)
  expect(log[0]).toMatch(new RegExp(`^play .*audio/${a}$`))
  expect(log[1]).toMatch(new RegExp(`^pause .*audio/${a}$`))
  expect(log[2]).toMatch(new RegExp(`^play .*audio/${b}$`))
  stopSpeaking()
  expect(log[3]).toMatch(new RegExp(`^pause .*audio/${b}$`))
})
test('the device voice is used only when chosen and present', () => {
  const played: string[] = []
  const said: string[] = []
  vi.stubGlobal('Audio', class { play() { played.push('file'); return Promise.resolve() } pause() {} })
  vi.stubGlobal('SpeechSynthesisUtterance', class { text: string; constructor(t: string) { this.text = t } })
  let voices = [{ lang: 'pt-PT', name: 'Joana' }]
  vi.stubGlobal('speechSynthesis', { getVoices: () => voices, cancel() {}, speak: (u: { text: string }) => said.push(u.text) })
  speak('um')
  expect([played.length, said]).toEqual([1, []])
  setSound('device')
  speak('dois')
  expect([played.length, said]).toEqual([1, ['dois']])
  voices = [{ lang: 'en-US', name: 'Samantha' }]
  speak('três')
  expect([played.length, said]).toEqual([2, ['dois']])
})

test('a hint in brackets is shown in a gap sentence but never spoken', () => {
  expect(spokenGap({ id: 'x', text: '___, please. (you)', answer: 'Come', meaning: '' })).toBe('Come, please.')
})
