import { describe, expect, test } from 'vitest'
import { FRAME, PHONE_RATE, lostFrames, throughPhone } from '../src/core/phone.ts'
import { seeded } from './fixtures.ts'

const RATE = 22050
const tone = (hz: number, seconds = 1) => Float32Array.from({ length: RATE * seconds }, (_, i) => 0.5 * Math.sin((2 * Math.PI * hz * i) / RATE))
const loudness = (s: Float32Array) => Math.sqrt(s.slice(800, -800).reduce((sum, x) => sum + x * x, 0) / (s.length - 1600))
/** How much of one tone is left in a mix with a voice-like one. */
const share = (hz: number) => {
  const other = tone(hz)
  const mix = tone(1000).map((x, i) => (x + other[i]!) / 2)
  const out = throughPhone(mix, RATE, 0, seeded(1))
  const level = (f: number) => {
    let [a, b] = [0, 0]
    out.forEach((x, i) => { a += x * Math.sin((2 * Math.PI * f * i) / PHONE_RATE); b += x * Math.cos((2 * Math.PI * f * i) / PHONE_RATE) })
    return Math.hypot(a, b)
  }
  return level(hz) / level(1000)
}

describe('phone line', () => {
  test('keeps the voice band and cuts what a phone cuts', () => {
    expect(share(2000)).toBeGreaterThan(0.7)
    expect(share(80)).toBeLessThan(1 / 8)
    // What lies above 4 kHz would come back folded to 8000 - 6000.
    expect(share(6000)).toBeLessThan(1 / 8)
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
  test('every voice comes out equally loud, a deep one too, and peaks do not crackle', () => {
    const [middle, bright] = [tone(900), tone(1800)]
    const deep = tone(160).map((x, i) => (x + 0.15 * middle[i]!) * 0.5)
    const high = tone(500).map((x, i) => x + 0.5 * bright[i]!)
    const [a, b] = [deep, high].map(s => loudness(throughPhone(s, RATE, 0, seeded(7))))
    expect(a! / b!).toBeGreaterThan(0.85)
    expect(a! / b!).toBeLessThan(1.15)
    const spiky = tone(700).map((x, i) => (i % 2205 < 40 ? x * 2 : x * 0.05))
    expect(throughPhone(spiky, RATE, 0, seeded(8)).every(x => Math.abs(x) < 0.99)).toBe(true)
  })
  test('silence and an empty recording are fine', () => {
    expect(throughPhone(new Float32Array(0), RATE, 0.1, seeded(6))).toHaveLength(0)
    expect(throughPhone(new Float32Array(2205), RATE, 0.1, seeded(6)).every(x => Math.abs(x) < 0.02)).toBe(true)
  })
})
