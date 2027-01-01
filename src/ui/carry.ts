import { COURSE } from '../content/index.ts'
import type { Native } from '../content/native.ts'
import { isNew } from '../core/progress.ts'
import { pack, unpack, type Luggage } from '../storage/carry.ts'
import { loadProgress, saveProgress } from '../storage/store.ts'
import { address, nativeFor } from './components/LanguageSwitch.tsx'
import { isInstalled, isIos } from './install.ts'
import { lastCourse, rememberCourse } from './last-course.ts'
import { current, flushed } from './state.ts'

/**
 * On iPhones the game on the home screen can't see what Safari keeps. So the address it is
 * added with holds the progress, after the # sign, which browsers never send to a server.
 */
const ROUTE = '#/carry/'
const CARRIED = 'carried-over'
export const COURSES = ['uk', 'pt', 'en'] as const

/** What was learned in all the courses, packed for an address. */
export async function luggage(): Promise<string | undefined> {
  const saves: Luggage['saves'] = {}
  for (const c of COURSES) {
    const p = c === COURSE.id ? current() : await loadProgress(`learn-${c}`)
    if (!isNew(p)) saves[c] = p
  }
  if (!Object.keys(saves).length) return undefined
  const last = lastCourse()
  return pack({ course: last && saves[last] ? last : COURSE.id, native: COURSE.native, saves })
}

type Manifest = { start_url?: string; scope?: string; icons?: { src: string }[] }
/** What the page's manifest holds. iPhones read only the first manifest a page gets, so it is given once. */
let given: string | undefined

async function giveManifest(text: string, start: string, here: URL) {
  given = text
  const original = await fetch(new URL('manifest.webmanifest', here)).then(r => r.json() as Promise<Manifest>).catch(() => undefined)
  if (!original) return
  const icons = original.icons?.map(i => ({ ...i, src: new URL(i.src, here).href }))
  // The other courses are in folders of the first one, and must open inside the app too.
  const scope = new URL(COURSE.id === 'pt' ? './' : '../', here).href
  const link = document.createElement('link')
  link.rel = 'manifest'
  link.href = `data:application/manifest+json,${encodeURIComponent(JSON.stringify({ ...original, id: scope, start_url: start, scope, icons }))}`
  document.head.append(link)
}

/** Puts the progress into the address that the home screen will remember. Says whether there was any. */
async function prepare(): Promise<boolean> {
  const text = await luggage()
  if (!text) return false
  const here = new URL(location.pathname, location.origin)
  const start = `${here}${ROUTE}${text}`
  // Without a manifest, iPhones take the page's own address.
  if (/^#\/(install|carry)(\/|$)/.test(location.hash)) history.replaceState(null, '', start)
  if (given === undefined) await giveManifest(text, start, here)
  return true
}

let last: Promise<boolean> | undefined
const queued = () => (last = (last ?? Promise.resolve(false)).then(prepare).catch(() => false))

const RENEWED = 'carry-renewed'
/** Resolves once the address holds everything learned so far. */
export async function readyToCarry(): Promise<boolean> {
  await flushed()
  const any = await queued()
  if (!any || given === undefined) return any
  const now = await luggage()
  if (now === undefined || now === given) return any
  // Learned since the page opened: only a page opened anew can give a new manifest.
  try {
    if (sessionStorage.getItem(RENEWED) === now) return any
    sessionStorage.setItem(RENEWED, now)
  } catch { return any }
  location.reload()
  return new Promise(() => {})
}

/** For those who add the game without our guide: what was learned before this visit goes along. */
export function startCarrying() {
  if (isIos() && !isInstalled()) void queued()
}

/** In the game just opened from the home screen: takes the progress over, once. Says where to go on. */
export async function arrive(): Promise<string | undefined> {
  if (!isInstalled() || !location.hash.startsWith(ROUTE)) return undefined
  const brought = await unpack(location.hash.slice(ROUTE.length))
  // The address stays the same for ever, so an old copy must not come back after "start over".
  let taken = false
  try { taken = localStorage.getItem(CARRIED) !== null } catch { /* storage is blocked */ }
  let opened: Native | undefined
  if (brought && !taken) {
    let whole = true
    for (const c of COURSES) {
      const save = brought.saves[c]
      if (!save) continue
      const here = await loadProgress(`learn-${c}`)
      if (!isNew(here)) continue
      if ((await saveProgress({ ...save, rev: here.rev }, `learn-${c}`)).ok) opened ??= brought.course
      else whole = false
    }
    try { if (whole) localStorage.setItem(CARRIED, '1') } catch { /* storage is blocked */ }
    if (opened) rememberCourse(opened)
  }
  const course = opened ?? lastCourse() ?? COURSE.id
  return address(course, nativeFor(course, opened ? brought!.native : COURSE.native), '#/')
}
