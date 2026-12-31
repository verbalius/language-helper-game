import { useEffect, useState } from 'preact/hooks'
import { COURSE } from '../content/index.ts'
import { merge } from '../core/merge.ts'
import { emptyProgress, isNew, type Progress } from '../core/progress.ts'
import type { Native } from '../content/native.ts'
import { loadProgress, saveProgress } from '../storage/store.ts'
import { rememberCourse } from './last-course.ts'
import { CLIENT_ID, loadSignIn, readAll, signedIn, signIn, signOut, syncFile, type SyncResult } from '../storage/drive.ts'
import { forgetPlaces } from './place.ts'
import { current, onChange, startProgress, update } from './state.ts'

const PAUSE = 15_000
/** Needs no upload of its own: it is in Drive already, or its upload failed and waits for the next change. */
let settled: Progress | undefined
let timer: ReturnType<typeof setTimeout> | undefined
let running: Promise<SyncResult> | undefined

function sync(): Promise<SyncResult> {
  clearTimeout(timer)
  return (running ??= (async () => {
    const token = signedIn()
    if (!token) return { ok: false, reason: 'signin' } as const
    const lastBackupAt = new Date().toISOString()
    let sent = current()
    const result = await syncFile(token, `${COURSE.database}.json`, remote => {
      // On a new device the settings come along too.
      if (remote) update(p => (isNew(p) ? { ...remote, rev: p.rev, settings: { ...remote.settings, drive: 'on' } } : merge(p, remote)))
      sent = current()
      return { ...sent, lastBackupAt }
    })
    settled = sent
    if (result.ok) {
      const unchanged = current() === sent
      update(p => ({ ...p, lastBackupAt }))
      if (unchanged) settled = current()
    } else if (result.reason === 'signin') signOut()
    return result
  })().finally(() => {
    running = undefined
    // Whatever was learned during the upload goes into the next one.
    clearTimeout(timer)
    schedule()
  }))
}

const unsaved = () => Boolean(signedIn()) && current() !== settled && !isNew(current())

function schedule() {
  if (running || !unsaved()) return
  clearTimeout(timer)
  timer = setTimeout(() => void sync(), PAUSE)
}

/** At the end of every lesson, call or review. Does nothing for those who don't use Drive. */
export function saveNow() {
  if (CLIENT_ID && unsaved()) void sync()
}

/** Asks the browser not to clear what is kept here when space runs low. */
const keepForGood = () => void globalThis.navigator?.storage?.persist?.().catch(() => {})

/** While signed in, fetches what other devices saved, then saves after each lesson, after a pause, and when the learner leaves. */
export function startCloud() {
  if (!CLIENT_ID) return
  onChange(schedule)
  saveNow()
  globalThis.addEventListener?.('hashchange', saveNow)
  // An upload that failed without a connection is tried again.
  globalThis.addEventListener?.('online', () => { if (signedIn() && !isNew(current())) void sync() })
  globalThis.document?.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveNow()
  })
}

/** Forgets everything learned in this app. Leaves Drive first, or the copy there would bring it all back. */
export async function startOver() {
  signOut()
  await running?.catch(() => {})
  rememberCourse(undefined)
  forgetPlaces()
  update(emptyProgress)
}

const lastUsed = (p: Progress) => p.streak.lastDay ?? p.lastBackupAt?.slice(0, 10) ?? ''
export type DriveRestored = { ok: true; course: Native; native?: Native } | { ok: false; reason: 'none' | 'popup' | 'newer' | 'failed' }
/** For the start screen: brings back every course saved in Drive and says which was learned last. The page must load anew afterwards. */
export async function restoreFromDrive(): Promise<DriveRestored> {
  const entered = await signIn(CLIENT_ID!)
  const result = entered.ok ? await readAll(signedIn()!) : entered
  if (!result.ok) return { ok: false, reason: result.reason === 'popup' || result.reason === 'newer' ? result.reason : 'failed' }
  const saved = result.saved.filter(s => !isNew(s.progress)).toSorted((a, b) => lastUsed(b.progress).localeCompare(lastUsed(a.progress)))
  if (!saved.length) return { ok: false, reason: 'none' }
  for (const { course, progress } of saved) {
    const database = `learn-${course}`
    const here = await loadProgress(database)
    const joined = isNew(here) ? { ...progress, rev: here.rev } : merge(here, progress)
    const kept = await saveProgress({ ...joined, settings: { ...joined.settings, drive: 'on' } }, database)
    if (!kept.ok) return { ok: false, reason: 'failed' }
  }
  // This page still holds what was here before, and would save that over the settings just restored.
  await startProgress()
  settled = current()
  keepForGood()
  return { ok: true, course: saved[0]!.course, native: saved[0]!.native }
}

export function useDrive() {
  const [state, setState] = useState<'idle' | 'busy' | SyncResult>('idle')
  useEffect(() => { if (CLIENT_ID) loadSignIn().catch(() => {}) }, []) // Tried again on the press.
  const start = async () => {
    setState('busy')
    const entered = await signIn(CLIENT_ID!)
    if (entered.ok && current().settings.drive !== 'on') update(p => ({ ...p, settings: { ...p.settings, drive: 'on' } }))
    if (entered.ok) keepForGood()
    const result = entered.ok ? await sync() : entered
    setState(result)
    return result.ok
  }
  return { available: Boolean(CLIENT_ID), state, start }
}
