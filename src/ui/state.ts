import { useEffect, useLayoutEffect, useState } from 'preact/hooks'
import { emptyProgress, type Progress } from '../core/progress.ts'
import { loadProgress, saveProgress } from '../storage/store.ts'

export type SaveState = 'ok' | 'stale' | 'unavailable'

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
  if (progress === saved) return
  const snapshot = progress
  const result = await saveProgress({ ...snapshot, rev })
  if (result.ok) {
    rev = result.progress.rev
    saved = snapshot
    if (saveState === 'unavailable') saveState = 'ok'
  } else {
    saveState = result.reason
    if (result.reason === 'stale') adopt(await loadProgress())
  }
  notify()
}

export function update(fn: (p: Progress) => Progress) {
  progress = fn(progress)
  notify()
  queue = queue.then(flush)
}

export function useProgress() {
  const [, redraw] = useState(0)
  useEffect(() => {
    const listener = () => redraw(n => n + 1)
    listeners.add(listener)
    return () => void listeners.delete(listener)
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
