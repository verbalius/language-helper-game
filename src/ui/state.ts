import { useEffect, useLayoutEffect, useState } from 'preact/hooks'
import { merge } from '../core/merge.ts'
import { emptyProgress, type Progress } from '../core/progress.ts'
import { loadProgress, saveProgress } from '../storage/store.ts'

export type SaveState = 'ok' | 'unavailable'

let progress = emptyProgress()
let saved: Progress = progress
let rev = 0
let saveState: SaveState = 'ok'
let queue: Promise<void> = Promise.resolve()
const listeners = new Set<() => void>()
const notify = () => listeners.forEach(l => l())

function adopt(p: Progress) {
  progress = saved = p
  rev = p.rev
}

export async function startProgress() {
  adopt(await loadProgress())
}

async function flush() {
  for (let attempt = 0; progress !== saved && attempt < 3; attempt++) {
    const snapshot = progress
    const result = await saveProgress({ ...snapshot, rev })
    if (result.ok) {
      rev = result.progress.rev
      saved = snapshot
      saveState = 'ok'
    } else if (result.reason === 'unavailable') {
      saveState = 'unavailable'
      break
    } else {
      // Another tab has saved meanwhile: keep what was learned in both.
      const stored = await loadProgress()
      rev = stored.rev
      progress = merge(progress, stored)
    }
  }
  notify()
}

/** Resolves when everything so far is saved. */
export const flushed = () => queue
export const current = () => progress
export function onChange(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

export function update(fn: (p: Progress) => Progress) {
  progress = fn(progress)
  notify()
  queue = queue.then(flush)
}

export function useProgress() {
  const [, redraw] = useState(0)
  useEffect(() => {
    return onChange(() => redraw(n => n + 1))
  }, [])
  return { progress, update, saveState }
}

export const go = (path: string) => { location.hash = path }
export function useRoute(): string[] {
  const read = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  const [route, setRoute] = useState(read)
  // Before the first paint: a link tapped right away must not be missed.
  useLayoutEffect(() => {
    const listener = () => { setRoute(read()); scrollTo(0, 0) }
    addEventListener('hashchange', listener)
    return () => removeEventListener('hashchange', listener)
  }, [])
  return route
}
