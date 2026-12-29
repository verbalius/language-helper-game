import { describe, expect, test } from 'vitest'
import { FRAME, PHONE_RATE, lostFrames, throughPhone } from '../src/core/phone.ts'
import { seeded } from './fixtures.ts'

const RATE = 22050
const tone = (hz: number, seconds = 1) => Float32Array.from({ length: RATE * seconds }, (_, i) => 0.5 * Math.sin((2 * Math.PI * hz * i) / RATE))
const loudness = (s: Float32Array) => Math.sqrt(s.slice(800, -800).reduce((sum, x) => sum + x * x, 0) / (s.length - 1600))
const clean = (hz: number) => loudness(throughPhone(tone(hz), RATE, 0, seeded(1)))

describe('phone line', () => {
  test('keeps the voice band and cuts what a phone cuts', () => {
    expect(clean(1000)).toBeGreaterThan(0.25)
    expect(clean(80)).toBeLessThan(clean(1000) / 8)
    expect(clean(6000)).toBeLessThan(clean(1000) / 8)
  })
  test('comes out at 8 kHz with the same length and without clipping', () => {
    const out = throughPhone(tone(700), RATE, 0.1, seeded(2))
    expect(Math.abs(out.length - PHONE_RATE)).toBeLessThanOrEqual(1)
    expect(out.every(x => Number.isFinite(x) && Math.abs(x) <= 1)).toBe(true)
  })
  test.each([0.02, 0.08, 0.18])('loses about %s of the packets, in short bursts', share => {
    const lost = lostFrames(50_000, share, seeded(3))
    const count = lost.filter(Boolean).length
    expect(count / lost.length).toBeGreaterThan(share * 0.8)
    expect(count / lost.length).toBeLessThan(share * 1.2)
    const bursts = lost.filter((x, i) => x && !lost[i - 1]).length
    expect(count / bursts).toBeGreaterThan(1.5)
  })
  test('a perfect line loses nothing, and a lost packet is heard as a gap', () => {
    expect(lostFrames(1000, 0, seeded(4)).some(Boolean)).toBe(false)
    const out = throughPhone(tone(1000, 4), RATE, 0.18, seeded(5))
    const quiet = Array.from({ length: Math.floor(out.length / FRAME) }, (_, i) => out.slice(i * FRAME, (i + 1) * FRAME))
      .filter(f => f.every(x => Math.abs(x) < 0.05)).length
    expect(quiet).toBeGreaterThan(2)
  })
  test('silence and an empty recording are fine', () => {
    expect(throughPhone(new Float32Array(0), RATE, 0.1, seeded(6))).toHaveLength(0)
    expect(throughPhone(new Float32Array(2205), RATE, 0.1, seeded(6)).every(x => Math.abs(x) < 0.02)).toBe(true)
  })
})
