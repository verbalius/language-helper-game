import { STEPS, type Progress } from './progress.ts'

const later = (a?: string | null, b?: string | null) => ((a ?? '') >= (b ?? '') ? a : b)
const best = (a: Record<string, number> = {}, b: Record<string, number> = {}) =>
  Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map(k => [k, Math.max(a[k] ?? 0, b[k] ?? 0)]))

const DAY = 86_400_000
/** Days learned on either device count, as long as no day is missing between them. */
function joinStreaks(a: Progress['streak'], b: Progress['streak']): Progress['streak'] {
  if (!a.lastDay || !b.lastDay) return a.lastDay ? a : b
  const [old, recent] = a.lastDay < b.lastDay ? [a, b] : [b, a]
  const last = Date.parse(recent.lastDay!) / DAY
  const oldLast = Date.parse(old.lastDay!) / DAY
  const first = last - recent.count + 1
  if (oldLast < first - 1) return recent
  return { count: last - Math.min(first, oldLast - old.count + 1) + 1, lastDay: recent.lastDay }
}

/** Joins the progress of two devices so that nothing learned on either is lost. Settings stay those of `here`. */
export function merge(here: Progress, there: Progress): Progress {
  const cards = { ...there.cards }
  for (const [id, card] of Object.entries(here.cards)) {
    const other = cards[id]
    if (!other || new Date(card.last_review) >= new Date(other.last_review)) cards[id] = card
  }
  const blocks = { ...there.blocks }
  for (const [id, block] of Object.entries(here.blocks)) {
    const other = blocks[Number(id)]
    const completedAt = block.completedAt ?? other?.completedAt
    blocks[Number(id)] = {
      stepsDone: STEPS.filter(s => block.stepsDone.includes(s) || other?.stepsDone.includes(s)),
      ...(completedAt && { completedAt }),
    }
  }
  const newest = <T,>(a: T, b: T, day: (v: T) => string | null, count: (v: T) => number) => {
    if (day(a) === day(b)) return count(a) >= count(b) ? a : b
    return later(day(a), day(b)) === day(a) ? a : b
  }
  const alphabet = Math.max(here.alphabet ?? 0, there.alphabet ?? 0)
  const startBlock = Math.max(here.startBlock ?? 0, there.startBlock ?? 0)
  const lettersKnown = here.lettersKnown ?? there.lettersKnown
  const lastBackupAt = later(here.lastBackupAt, there.lastBackupAt)
  return {
    ...here,
    cards,
    blocks,
    today: newest(here.today, there.today, t => t.day, t => t.newCount),
    streak: joinStreaks(here.streak, there.streak),
    ...((here.calls || there.calls) && { calls: best(here.calls, there.calls) }),
    ...(alphabet > 0 && { alphabet }),
    ...(startBlock > 0 && { startBlock }),
    ...(lettersKnown !== undefined && { lettersKnown }),
    ...((here.welcomed || there.welcomed) && { welcomed: true }),
    ...(lastBackupAt && { lastBackupAt }),
  }
}
