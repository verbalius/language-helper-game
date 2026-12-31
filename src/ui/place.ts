import { CATALOG, COURSE, VERBS } from '../content/index.ts'
import type { Exercise } from '../core/session.ts'

/** Where the learner stopped in a step, so that closing the game loses nothing. Kept on this device only. */
export type Place = { queue: Exercise[]; turn: number }
const PREFIX = `${COURSE.database}-place-`
// Answers to choose from are in the learner's own language.
const keyOf = (name: string) => `${PREFIX}${COURSE.native}-${name}`

/** A newer version of the game may no longer have what was left. */
const exists = (e: Exercise) =>
  e.type === 'gap' ? CATALOG.gaps.has(e.gapId)
  : e.type === 'verb' ? VERBS.some(v => v.inf === e.inf)
  : e.type === 'choose' ? e.options.includes(CATALOG.items.get(e.itemId)?.meaning ?? '\0')
  : CATALOG.items.has(e.itemId)

export function readPlace<T = Place>(name: string): T | undefined {
  try { return (JSON.parse(localStorage.getItem(keyOf(name)) ?? 'null') as T | null) ?? undefined } catch { return undefined }
}
export function placeIn(name: string): Place | undefined {
  const place = readPlace(name)
  return place && Array.isArray(place.queue) && place.queue.length && place.queue.every(exists) ? place : undefined
}
export function keepPlace(name: string, place: unknown) {
  try { localStorage.setItem(keyOf(name), JSON.stringify(place)) } catch { /* storage is blocked or full */ }
}
export function leavePlace(name: string) {
  try { localStorage.removeItem(keyOf(name)) } catch { /* storage is blocked */ }
}
export function forgetPlaces() {
  try { for (const k of Object.keys(localStorage)) if (k.startsWith(PREFIX)) localStorage.removeItem(k) } catch { /* storage is blocked */ }
}
