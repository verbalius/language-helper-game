import { LINES } from '../core/phone.ts'
import { STEPS, type Progress } from '../core/progress.ts'

export type BackupResult = { ok: true; progress: Progress } | { ok: false; reason: 'damaged' | 'newer' }

export const makeBackup = (p: Progress) => JSON.stringify(p, null, 1)

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const isCount = (v: unknown) => Number.isInteger(v) && (v as number) >= 0
const isNumber = (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v >= 0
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
  (v.calls === undefined || (isObject(v.calls) && Object.values(v.calls).every(isCount))) &&
  (v.lastBackupAt === undefined || isDate(v.lastBackupAt))

export function readBackup(text: string): BackupResult {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return { ok: false, reason: 'damaged' }
  }
  if (!isObject(data)) return { ok: false, reason: 'damaged' }
  if (typeof data.version === 'number' && data.version > 1) return { ok: false, reason: 'newer' }
  if (data.version !== 1 || !isProgress(data)) return { ok: false, reason: 'damaged' }
  return { ok: true, progress: data as Progress }
}
