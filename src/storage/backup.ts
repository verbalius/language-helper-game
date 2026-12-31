import { COURSE } from '#course'
import { LINES } from '../core/phone.ts'
import type { Native } from '../content/native.ts'
import { STEPS, type Progress } from '../core/progress.ts'

export type BackupResult = { ok: true; progress: Progress } | { ok: false; reason: 'damaged' | 'newer' | 'other' }

export const makeBackup = (p: Progress) => JSON.stringify({ course: COURSE.id, native: COURSE.native, ...p }, null, 1)

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const isCount = (v: unknown) => Number.isInteger(v) && (v as number) >= 0
const isNumber = (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v >= 0
const isFlag = (v: unknown) => v === undefined || typeof v === 'boolean'
const isDate = (v: unknown) => typeof v === 'string' && !Number.isNaN(Date.parse(v))
const isDay = (v: unknown) => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v)

const isCard = (v: unknown) =>
  isObject(v) && isDate(v.due) && isDate(v.last_review) && isNumber(v.stability) && isNumber(v.difficulty) &&
  isCount(v.scheduled_days) && isCount(v.learning_steps) && isCount(v.reps) && isCount(v.lapses) && isCount(v.state) && (v.state as number) <= 3

const isBlock = (v: unknown) =>
  isObject(v) && Array.isArray(v.stepsDone) && v.stepsDone.every(s => (STEPS as readonly unknown[]).includes(s)) &&
  (v.completedAt === undefined || isDate(v.completedAt))

const isProgress = (v: Record<string, unknown>): boolean =>
  isCount(v.rev) &&
  isObject(v.cards) && Object.entries(v.cards).every(([k, c]) => /:(prod|rec)$/.test(k) && isCard(c)) &&
  isObject(v.blocks) && Object.entries(v.blocks).every(([k, b]) => /^\d+$/.test(k) && isBlock(b)) &&
  isObject(v.today) && isCount(v.today.newCount) && (v.today.day === '' || isDay(v.today.day)) &&
  isObject(v.streak) && isCount(v.streak.count) && (v.streak.lastDay === null || isDay(v.streak.lastDay)) &&
  isObject(v.settings) && isCount(v.settings.newPerDay) && typeof v.settings.hideVulgar === 'boolean' &&
  [undefined, 'recorded', 'device'].includes(v.settings.sound as undefined) &&
  (v.settings.phoneLine === undefined || Object.keys(LINES).includes(v.settings.phoneLine as string)) &&
  isFlag(v.settings.latinHidden) && isFlag(v.settings.ownKeyboard) && [undefined, 'app', 'phone'].includes(v.settings.keyboard as undefined) && (v.alphabet === undefined || isCount(v.alphabet)) &&
  [undefined, 'on', 'off'].includes(v.settings.drive as undefined) && isFlag(v.lettersKnown) && isFlag(v.welcomed) && (v.startBlock === undefined || isCount(v.startBlock)) &&
  (v.calls === undefined || (isObject(v.calls) && Object.values(v.calls).every(isCount))) &&
  (v.lastBackupAt === undefined || isDate(v.lastBackupAt))

/** Which app made a backup that this one can't read. */
export function courseOf(text: string): unknown {
  try {
    return (JSON.parse(text) as { course?: unknown }).course ?? 'pt'
  } catch {
    return undefined
  }
}

/** The learner's own language, in backups that name it. */
export function nativeIn(text: string): Native | undefined {
  try {
    const { native } = JSON.parse(text) as { native?: unknown }
    return (['uk', 'pt', 'en'] as const).find(n => n === native)
  } catch {
    return undefined
  }
}

export function readBackup(text: string, app: Native = COURSE.id): BackupResult {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return { ok: false, reason: 'damaged' }
  }
  if (!isObject(data)) return { ok: false, reason: 'damaged' }
  if (typeof data.version === 'number' && data.version > 1) return { ok: false, reason: 'newer' }
  // The first backups did not name their app; only the Portuguese one existed.
  const { course = 'pt', native: _, ...progress } = data
  if (course !== app) return { ok: false, reason: 'other' }
  if (data.version !== 1 || !isProgress(data)) return { ok: false, reason: 'damaged' }
  return { ok: true, progress: progress as Progress }
}
