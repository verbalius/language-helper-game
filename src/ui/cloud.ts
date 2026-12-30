import { useEffect, useState } from 'preact/hooks'
import { COURSE } from '../content/index.ts'
import { merge } from '../core/merge.ts'
import { emptyProgress, type Progress } from '../core/progress.ts'
import { CLIENT_ID, loadSignIn, signedIn, signIn, signOut, syncFile, type SyncResult } from '../storage/drive.ts'
import { current, onChange, update } from './state.ts'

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
      if (remote) update(p => merge(p, remote))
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

function schedule() {
  if (running || !signedIn() || current() === settled) return
  clearTimeout(timer)
  timer = setTimeout(() => void sync(), PAUSE)
}

/** While signed in, saves a little after the learner pauses, and at once when they leave. */
export function startCloud() {
  if (!CLIENT_ID) return
  onChange(schedule)
  globalThis.document?.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && signedIn() && current() !== settled) void sync()
  })
}

/** Forgets everything learned in this app. Leaves Drive first, or the copy there would bring it all back. */
export async function startOver() {
  signOut()
  await running?.catch(() => {})
  update(emptyProgress)
}

export function useDrive() {
  const [state, setState] = useState<'idle' | 'busy' | SyncResult>('idle')
  useEffect(() => { if (CLIENT_ID) loadSignIn().catch(() => {}) }, []) // Tried again on the press.
  const start = async () => {
    setState('busy')
    const entered = await signIn(CLIENT_ID!)
    if (entered.ok && current().settings.drive !== 'on') update(p => ({ ...p, settings: { ...p.settings, drive: 'on' } }))
    const result = entered.ok ? await sync() : entered
    setState(result)
    return result.ok
  }
  return { available: Boolean(CLIENT_ID), state, start }
}
