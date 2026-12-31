import { existsSync, mkdtempSync, readFileSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { inspect, prepare } from '../recorder/clip.ts'
import { takeStore } from '../recorder/store.ts'
import { TEXTS } from '../recorder/texts.ts'
import { readWav, writeWav } from '../recorder/wav.ts'
import { CALLS } from '../src/content/index.ts'
import { BLOCKS } from '../src/content/index.ts'
import { askAgain, audioName, callTexts, spokenTexts } from '../src/speech/audio.ts'

const RATE = 48000
const silence = (seconds: number, noise = 0.0005) =>
  Float32Array.from({ length: seconds * RATE }, (_, i) => (i % 2 ? noise : -noise))
const tone = (seconds: number, level: number) =>
  Float32Array.from({ length: seconds * RATE }, (_, i) => level * Math.sin((2 * Math.PI * 220 * i) / RATE))
const join3 = (...parts: Float32Array[]) => Float32Array.from(parts.flatMap(p => [...p]))
const spoken = (level = 0.3, noise?: number) => join3(silence(0.4, noise), tone(0.5, level), silence(0.4, noise))

test('offers every text the game says, once each, but for the request to repeat, which each call has in its own voice', () => {
  const wanted = new Set([...spokenTexts(BLOCKS), ...callTexts(CALLS)].filter(t => !CALLS.some(c => t === askAgain(c))).map(audioName))
  expect(TEXTS.length).toBe(wanted.size)
  expect(new Set(TEXTS.map(t => t.name))).toEqual(wanted)
  expect(TEXTS.every(t => t.name === audioName(t.text) && t.meaning && !/[|\n]/.test(t.text))).toBe(true)
})

test('a WAV file keeps the sound and its sample rate', () => {
  const { samples, rate } = readWav(writeWav(Float32Array.of(0, 0.5, -0.5, 1, -1, 2), 44100))
  expect(rate).toBe(44100)
  ;[0, 0.5, -0.5, 1, -1, 1].forEach((v, i) => expect(samples[i]).toBeCloseTo(v, 3))
  expect(() => readWav(new TextEncoder().encode('not a wav file at all, just some text here....'))).toThrow()
})

test('a good take gets no warnings; bad ones say why', () => {
  expect(inspect(spoken(), RATE).problems).toEqual([])
  expect(inspect(silence(1), RATE).problems).toEqual(['empty'])
  expect(inspect(new Float32Array(0), RATE).problems).toEqual(['empty'])
  expect(inspect(spoken(1.2).map(v => Math.max(-1, Math.min(1, v))), RATE).problems).toEqual(['loud'])
  expect(inspect(spoken(0.03, 0.0001), RATE).problems).toEqual(['quiet'])
  expect(inspect(spoken(0.3, 0.02), RATE).problems).toEqual(['noisy'])
  expect(inspect(join3(tone(0.5, 0.3), silence(0.4)), RATE).problems).toEqual(['cut'])
  expect(inspect(join3(silence(0.4), tone(0.5, 0.3)), RATE).problems).toEqual(['cut'])
})

test('clips for the game are trimmed, padded, faded and equally loud', () => {
  const quiet = prepare(join3(silence(2, 0.0001), tone(0.5, 0.05), silence(3, 0.0001)), RATE)
  const loud = prepare(join3(silence(0.2), tone(0.5, 0.8), silence(0.2)), RATE)
  for (const clip of [quiet, loud]) {
    expect(clip.length / RATE).toBeGreaterThan(1.5)
    expect(clip.length / RATE).toBeLessThan(1.8)
    expect(clip[0]).toBe(0)
    expect(Math.abs(clip.at(-1)!)).toBe(0)
  }
  const peak = (s: Float32Array) => s.reduce((m, v) => Math.max(m, Math.abs(v)), 0)
  expect(peak(quiet)).toBeCloseTo(peak(loud), 1)
  expect(peak(loud)).toBeLessThan(0.9)
})

test('saving keeps the full take, its text and the previous version', () => {
  const dir = join(mkdtempSync(join(tmpdir(), 'takes-')), 'recordings')
  const store = takeStore(dir)
  expect(store.names()).toEqual([])
  const [a, b] = TEXTS
  const first = writeWav(spoken(0.2), RATE)
  const second = writeWav(spoken(0.4), RATE)
  store.save(a!.name, first)
  store.save(b!.name, first)
  store.save(a!.name, second)
  expect(store.names().sort()).toEqual([a!.name, b!.name].sort())
  expect(readFileSync(store.file(a!.name)).equals(Buffer.from(second))).toBe(true)
  const old = readdirSync(join(dir, 'replaced'))
  expect(old).toHaveLength(1)
  expect(readFileSync(join(dir, 'replaced', old[0]!)).equals(Buffer.from(first))).toBe(true)
  expect(readFileSync(join(dir, 'metadata.csv'), 'utf8').trim().split('\n').sort())
    .toEqual([`${a!.name}.wav|${a!.text}`, `${b!.name}.wav|${b!.text}`].sort())
})

test('refuses unknown names and files that are not sound', () => {
  const dir = join(mkdtempSync(join(tmpdir(), 'takes-')), 'recordings')
  const store = takeStore(dir)
  expect(() => store.save('../../evil', writeWav(spoken(), RATE))).toThrow()
  expect(() => store.save(TEXTS[0]!.name, new TextEncoder().encode('x'.repeat(100)))).toThrow()
  expect(existsSync(dir)).toBe(false)
})
