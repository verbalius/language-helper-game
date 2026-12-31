import type { Progress } from '../core/progress.ts'
import type { Native } from '../content/native.ts'
import { makeBackup, nativeIn, readBackup, type BackupResult } from './backup.ts'

const API = 'https://www.googleapis.com/drive/v3/files'
const UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files'
const SIGN_IN = 'https://accounts.google.com/gsi/client'
/** Only this app's own hidden folder; the person's files stay out of reach. */
const SCOPE = 'https://www.googleapis.com/auth/drive.appdata'

/** Made by the site's owner in Google Cloud. Without it the Drive button is not shown. */
export const CLIENT_ID: string | undefined = import.meta.env?.VITE_GOOGLE_CLIENT_ID || undefined

type Problem = Extract<BackupResult, { ok: false }>['reason'] | 'signin' | 'failed' | 'popup' | 'full'
export type SyncResult = { ok: true } | { ok: false; reason: Problem }

class DriveProblem extends Error {
  readonly reason: Problem
  constructor(reason: Problem) { super(reason); this.reason = reason }
}
/** Google refuses with 403 for very different reasons. */
async function refusal(response: Response): Promise<Problem> {
  if (response.status === 401) return 'signin'
  if (response.status !== 403) return 'failed'
  const answer = (await response.json().catch(() => undefined)) as { error?: { errors?: { reason?: string }[] } } | undefined
  const reason = answer?.error?.errors?.[0]?.reason
  return reason === 'insufficientPermissions' ? 'signin' : reason === 'storageQuotaExceeded' ? 'full' : 'failed'
}

const caller = (token: string, request: typeof fetch) => async (url: string, init: RequestInit = {}) => {
  const response = await request(url, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token}` } })
  if (!response.ok) throw new DriveProblem(await refusal(response))
  return response
}
async function idOf(name: string, call: ReturnType<typeof caller>): Promise<string | undefined> {
  const query = new URLSearchParams({ spaces: 'appDataFolder', q: `name = '${name}'`, fields: 'files(id)', orderBy: 'modifiedTime desc' })
  const { files } = (await (await call(`${API}?${query}`)).json()) as { files: { id: string }[] }
  return files[0]?.id
}

export type SavedCourse = { course: Native; native?: Native; progress: Progress }
/** Everything saved there, whichever course it belongs to. What can't be read is left out, unless nothing else is there. */
export async function readAll(token: string, request: typeof fetch = fetch): Promise<{ ok: true; saved: SavedCourse[] } | { ok: false; reason: Problem }> {
  const call = caller(token, request)
  try {
    const all = await Promise.all((['pt', 'uk', 'en'] as const).map(async course => {
      const id = await idOf(`learn-${course}.json`, call)
      if (!id) return undefined
      const text = await (await call(`${API}/${id}?alt=media`)).text()
      const backup = readBackup(text, course)
      return backup.ok ? { course, native: nativeIn(text), progress: backup.progress } : backup.reason
    }))
    const saved = all.filter(a => typeof a === 'object')
    const problem = all.find(a => typeof a === 'string')
    return !saved.length && problem ? { ok: false, reason: problem } : { ok: true, saved }
  } catch (e) {
    return { ok: false, reason: e instanceof DriveProblem ? e.reason : 'failed' }
  }
}

/**
 * Reads the saved progress, lets `join` add this device's, and writes the result back.
 * A file that cannot be read is left as it is.
 */
export async function syncFile(token: string, name: string, join: (remote?: Progress) => Progress, request: typeof fetch = fetch): Promise<SyncResult> {
  const call = caller(token, request)
  try {
    const id = await idOf(name, call)
    if (id) {
      const saved = readBackup(await (await call(`${API}/${id}?alt=media`)).text())
      if (!saved.ok) return saved
      const body = makeBackup(join(saved.progress))
      await call(`${UPLOAD}/${id}?uploadType=media`, { method: 'PATCH', body, headers: { 'Content-Type': 'application/json' } })
      return { ok: true }
    }
    const edge = 'progress-file'
    const part = (text: string) => `--${edge}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${text}\r\n`
    const body = `${part(JSON.stringify({ name, parents: ['appDataFolder'] }))}${part(makeBackup(join()))}--${edge}--`
    await call(`${UPLOAD}?uploadType=multipart`, { method: 'POST', body, headers: { 'Content-Type': `multipart/related; boundary=${edge}` } })
    return { ok: true }
  } catch (e) {
    return { ok: false, reason: e instanceof DriveProblem ? e.reason : 'failed' }
  }
}

type TokenReply = { access_token?: string; expires_in?: number | string }
type Google = {
  accounts: { oauth2: { initTokenClient: (o: { client_id: string; scope: string; callback: (r: TokenReply) => void; error_callback: (e: { type: string }) => void }) => { requestAccessToken: (o: { prompt: string }) => void } } }
}
const google = () => (globalThis as { google?: Google }).google

let loading: Promise<void> | undefined
/** Google's sign-in script. Fetched when the button appears: after the press it would come too late, and browsers block a window that doesn't open at once. */
export const loadSignIn = () => (loading ??= new Promise<void>((resolve, reject) => {
  const script = Object.assign(document.createElement('script'), { src: SIGN_IN, async: true })
  script.onload = () => resolve()
  script.onerror = () => { loading = undefined; script.remove(); reject(new Error('sign-in did not load')) }
  document.head.append(script)
}))

let token: Token | undefined
const SIGN_IN_KEPT = 'drive-sign-in'
type Token = { value: string; until: number }
function keptToken(): Token | undefined {
  try {
    const kept = JSON.parse(localStorage.getItem(SIGN_IN_KEPT) ?? 'null') as Token | null
    return typeof kept?.value === 'string' && typeof kept.until === 'number' ? kept : undefined
  } catch { return undefined }
}
/**
 * Google lets a page without a server stay signed in for about an hour. It is remembered on this device
 * for that long, as opening another course or the game anew would end it, and the saving with it.
 */
export const signedIn = () => ((token ??= keptToken()) && token.until > Date.now() ? token.value : undefined)
function keepToken(t: Token | undefined) {
  token = t
  try { if (t) localStorage.setItem(SIGN_IN_KEPT, JSON.stringify(t)); else localStorage.removeItem(SIGN_IN_KEPT) } catch { /* storage is blocked: until the page closes, then */ }
}
export const signOut = () => keepToken(undefined)

/** Opens Google's window, so it must follow a tap. */
export async function signIn(clientId: string): Promise<SyncResult> {
  if (signedIn()) return { ok: true }
  // No waiting when it is there already, so that the window opens within the press itself.
  if (!google()) {
    try {
      await loadSignIn()
    } catch {
      return { ok: false, reason: 'failed' }
    }
  }
  const api = google()
  if (!api) return { ok: false, reason: 'failed' } // A content blocker emptied the script.
  return new Promise(resolve => {
    api.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: SCOPE,
      callback: r => {
        if (!r.access_token) return resolve({ ok: false, reason: 'signin' })
        keepToken({ value: r.access_token, until: Date.now() + (Number(r.expires_in ?? 3600) - 60) * 1000 })
        resolve({ ok: true })
      },
      error_callback: e => resolve({ ok: false, reason: e.type === 'popup_failed_to_open' ? 'popup' : 'signin' }),
    }).requestAccessToken({ prompt: '' })
  })
}
