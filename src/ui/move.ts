import { useEffect, useState } from 'preact/hooks'
import { COURSE } from '../content/index.ts'
import { merge } from '../core/merge.ts'
import { isNew } from '../core/progress.ts'
import { unpack } from '../storage/carry.ts'
import { loadProgress, saveProgress } from '../storage/store.ts'
import { COURSES, luggage } from './carry.ts'
import { address, nativeFor } from './components/LanguageSwitch.tsx'
import { rememberCourse } from './last-course.ts'
import { flushed } from './state.ts'
import { S } from './strings.ts'

/**
 * The game moved to an address of its own. Browsers keep progress apart for every address, so the
 * old site must stay and hand it over: a plain redirect would leave it behind. It travels after
 * the # sign, which browsers never send to a server. See docs/moving.md.
 */
export const NEW_HOME = 'https://learn2speak.levops.link/'
const OLD_HOSTS = ['language-helper-clp.pages.dev']
const ROUTE = '#/moved/'
const JUST_MOVED = 'just-moved-in'

export const atOldHome = () => OLD_HOSTS.includes(location.hostname)
/** Nobody is sent away before the new address works, nor while offline. */
const newHomeWorks = () => fetch(`${NEW_HOME}manifest.webmanifest`, { mode: 'no-cors', cache: 'no-store' }).then(() => true, () => false)

export function useMoving() {
  const [ready, setReady] = useState(false)
  useEffect(() => { if (atOldHome()) void newHomeWorks().then(setReady) }, [])
  return ready
}
/** The new address with everything learned here, in all the courses. */
export async function addressWithProgress(): Promise<string> {
  await flushed()
  const text = await luggage()
  return text ? `${NEW_HOME}${ROUTE}${text}` : NEW_HOME
}

/** Whoever has nothing to lose at the old address goes on at once, to the same page of the new one. */
export async function leaveOldHome(): Promise<boolean> {
  if (!atOldHome()) return false
  for (const c of COURSES) if (!isNew(await loadProgress(`learn-${c}`))) return false
  if (!(await newHomeWorks())) return false
  location.replace(new URL(location.pathname.slice(1) + location.search + location.hash, NEW_HOME))
  return true
}

/** At the new address: takes in what was brought, next to what is already here. Says where to go on. */
export async function moveIn(): Promise<string | undefined> {
  if (!location.hash.startsWith(ROUTE)) return undefined
  const brought = await unpack(location.hash.slice(ROUTE.length))
  const saves = COURSES.flatMap(c => (brought?.saves[c] ? [{ db: `learn-${c}`, save: brought.saves[c] }] : []))
  if (!brought || !saves.length) return address(COURSE.id, COURSE.native, '#/')
  const pairs = await Promise.all(saves.map(async s => ({ ...s, here: await loadProgress(s.db) })))
  // Anyone can make such a link, so progress that is already here is never touched unasked.
  if (pairs.some(p => !isNew(p.here)) && !confirm(S.movedAsk)) return address(COURSE.id, COURSE.native, '#/')
  let whole = true
  for (const { db, save, here } of pairs) {
    const next = isNew(here) ? { ...save, rev: here.rev } : merge(here, save)
    if (!(await saveProgress(next, db)).ok) whole = false
  }
  rememberCourse(brought.course)
  try { sessionStorage.setItem(JUST_MOVED, whole ? 'yes' : 'no') } catch { /* only the message is lost */ }
  return address(brought.course, nativeFor(brought.course, brought.native), '#/')
}
export function takeMovedNote(): 'yes' | 'no' | undefined {
  try {
    const note = sessionStorage.getItem(JUST_MOVED)
    sessionStorage.removeItem(JUST_MOVED)
    return note === 'yes' || note === 'no' ? note : undefined
  } catch { return undefined }
}
