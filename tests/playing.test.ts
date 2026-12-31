import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { playRecording } from '../src/speech/audio.ts'
import { onSound, phaseOf, silence, take } from '../src/speech/playing.ts'

type Fake = { src: string; onplaying: () => void; onended: () => void; onpause: () => void; ended: boolean }
let made: Fake[]
beforeEach(() => {
  made = []
  vi.useFakeTimers()
  vi.stubGlobal('Audio', class { ended = false; currentTime = 0; src: string; constructor(src: string) { this.src = src; made.push(this as unknown as Fake) } play() { return Promise.resolve() } pause() {} })
})
afterEach(() => { silence(); vi.unstubAllGlobals(); vi.useRealTimers() })
const settle = () => vi.advanceTimersByTimeAsync(0)

test('a second press waits until the sound has ended', async () => {
  playRecording('só')
  expect(phaseOf('só')).toBe('loading')
  playRecording('só')
  made[0]!.onplaying()
  expect(phaseOf('só')).toBe('playing')
  playRecording('só')
  expect(made).toHaveLength(1)
  made[0]!.onended()
  await settle()
  expect(phaseOf('só')).toBeUndefined()
  playRecording('só')
  expect(made).toHaveLength(2)
})
test('another text takes over at once, and the end of the old one does not touch it', async () => {
  playRecording('um')
  playRecording('dois')
  made[0]!.onpause()
  await settle()
  expect([phaseOf('um'), phaseOf('dois')]).toEqual([undefined, 'loading'])
})
test('a sound cut off by another app, or never loaded, frees the button', async () => {
  playRecording('um')
  made[0]!.onplaying()
  made[0]!.onpause()
  await settle()
  expect(phaseOf('um')).toBeUndefined()
  playRecording('um')
  await vi.advanceTimersByTimeAsync(13_000)
  expect(phaseOf('um')).toBeUndefined()
})
test('those who watch hear of every change', () => {
  const seen: (string | undefined)[] = []
  const stop = onSound(() => seen.push(phaseOf('x')))
  const turn = take('x', () => {}, () => 0)
  turn.heard(); turn.done(); stop(); take('x', () => {}, () => 0)
  expect(seen).toEqual(['loading', 'playing', undefined])
})
