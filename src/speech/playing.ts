/** What is being said right now. One sound at a time, whatever plays it. */
export type Phase = 'loading' | 'playing'
type Sound = { key: string; phase: Phase; stop: () => void; position: () => number }

let sound: Sound | undefined
let timer: ReturnType<typeof setTimeout> | undefined
const listeners = new Set<() => void>()
function set(next: Sound | undefined) {
  sound = next
  listeners.forEach(l => l())
}

/** Undefined when it is silent. */
export const phaseOf = (key: string): Phase | undefined => (sound?.key === key ? sound.phase : undefined)
export function onSound(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

export function silence() {
  const { stop } = sound ?? {}
  clearTimeout(timer)
  if (sound) set(undefined)
  stop?.()
}

/** Loading for longer than this has failed: the button must work again. */
const PATIENCE = 12_000
export type Turn = { mine: () => boolean; heard: () => void; done: () => void }
/** Silences the rest. `stop` is called when something else starts, `position` tells whether the sound really moves. */
export function take(key: string, stop: () => void, position: () => number): Turn {
  silence()
  const mine: Sound = { key, phase: 'loading', stop, position }
  set(mine)
  timer = setTimeout(() => { if (sound === mine && mine.phase === 'loading') silence() }, PATIENCE)
  return {
    mine: () => sound === mine,
    heard: () => { if (sound === mine && mine.phase !== 'playing') { mine.phase = 'playing'; set(mine) } },
    done: () => { if (sound === mine) { clearTimeout(timer); set(undefined) } },
  }
}

// Phones may stop the sound while another app is open, without saying so. Then the buttons must not wait for its end.
globalThis.document?.addEventListener?.('visibilitychange', () => {
  const was = sound
  if (document.visibilityState !== 'visible' || !was) return
  const from = was.position()
  setTimeout(() => { if (sound === was && was.phase === 'playing' && was.position() === from) silence() }, 700)
})
