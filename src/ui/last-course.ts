import type { Native } from '../content/native.ts'

const KEY = 'last-course'
/** The course in use, since the game installed on a phone always opens at the first one. */
export const lastCourse = (): Native | undefined => {
  try { return (['uk', 'pt', 'en'] as const).find(c => c === localStorage.getItem(KEY)) } catch { return undefined }
}
export const rememberCourse = (course: Native | undefined) => {
  try { if (course) localStorage.setItem(KEY, course); else localStorage.removeItem(KEY) } catch { /* storage is blocked */ }
}
