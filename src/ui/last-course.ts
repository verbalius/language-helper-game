import type { Native } from '../content/native.ts'

const KEY = 'last-course'
/** The course in use, since the game installed on a phone always opens at the first one. */
export const lastCourse = (): Native | undefined => {
  try { return (['uk', 'pt', 'en'] as const).find(c => c === localStorage.getItem(KEY)) } catch { return undefined }
}
export const rememberCourse = (course: Native | undefined) => {
  try { if (course) localStorage.setItem(KEY, course); else localStorage.removeItem(KEY) } catch { /* storage is blocked */ }
}

const CHOICE = 'first-choice'
const USED = 'first-choice-used'
export type Choice = { course: Native; native: Native }
/** What a newcomer chose. On Android the game added to the home screen opens at the start page, and should not ask again. */
export const rememberChoice = (c: Choice) => {
  try { localStorage.setItem(CHOICE, JSON.stringify(c)); sessionStorage.setItem(USED, '1') } catch { /* asked again, then */ }
}
/** Given once each time the game is opened, so that going back to the start page still lets one choose anew. */
export const takeChoice = (): Choice | undefined => {
  try {
    if (sessionStorage.getItem(USED)) return undefined
    sessionStorage.setItem(USED, '1')
    return (JSON.parse(localStorage.getItem(CHOICE) ?? 'null') as Choice | null) ?? undefined
  } catch { return undefined }
}
const INTRO = 'intro-seen'
export const introSeen = () => { try { return localStorage.getItem(INTRO) !== null } catch { return false } }
export const rememberIntro = () => { try { localStorage.setItem(INTRO, '1') } catch { /* shown again next time */ } }
