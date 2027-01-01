import { createEmptyCard, fsrs, Rating, type Card } from 'ts-fsrs'
import { CATALOG, type Catalog } from '../content/index.ts'
import type { Item } from '../content/types.ts'
import { localDay, startOfDay, type CardKey, type Progress, type StoredCard } from './progress.ts'

export type Rate = 'again' | 'hard' | 'good' | 'easy'
export const KNOWN_DAYS = 30
const GRADE = { again: Rating.Again, hard: Rating.Hard, good: Rating.Good, easy: Rating.Easy } as const
// Whole-day intervals only: a lesson or review counts once a day.
const scheduler = fsrs({ enable_fuzz: false, enable_short_term: false })

const store = (c: Card, due: Date): StoredCard => ({
  due: due.toISOString(),
  last_review: c.last_review!.toISOString(),
  stability: c.stability,
  difficulty: c.difficulty,
  scheduled_days: c.scheduled_days,
  learning_steps: c.learning_steps,
  reps: c.reps,
  lapses: c.lapses,
  state: c.state,
})

const freshCard = (now: Date) => store(scheduler.next(createEmptyCard(now), now, Rating.Good).card, startOfDay(now, 1))
const knownCard = (now: Date): StoredCard => ({
  ...store(scheduler.next(createEmptyCard(now), now, Rating.Easy).card, startOfDay(now, KNOWN_DAYS)),
  stability: KNOWN_DAYS,
  scheduled_days: KNOWN_DAYS,
})

/** Vulgar items are taught to be understood, not used, so they get no production card. */
export const keysOf = (item: Item): CardKey[] => (item.label === 'vulgar' ? [`${item.id}:rec`] : [`${item.id}:prod`, `${item.id}:rec`])

const isSameOrPreviousDay = (day: string, ref: Date) => day === localDay(ref) || day === localDay(startOfDay(ref, 1))
const newToday = (p: Progress, now: Date) =>
  // The extra day covers a time zone change that moves the calendar back.
  isSameOrPreviousDay(p.today.day, now) ? p.today : { day: localDay(now), newCount: 0 }

export function touchStreak(p: Progress, now: Date): Progress {
  const { count, lastDay } = p.streak
  if (lastDay && isSameOrPreviousDay(lastDay, now)) return p
  const continues = lastDay === localDay(startOfDay(now, -1))
  return { ...p, streak: { count: continues ? count + 1 : 1, lastDay: localDay(now) } }
}

export function introduce(p: Progress, ids: string[], now: Date, opts: { known?: boolean } = {}, cat: Catalog = CATALOG): Progress {
  const cards = { ...p.cards }
  let added = 0
  for (const id of ids) {
    const item = cat.items.get(id)
    if (!item) continue
    const keys = keysOf(item).filter(k => !cards[k])
    for (const k of keys) cards[k] = opts.known ? knownCard(now) : freshCard(now)
    if (keys.length && !opts.known) added++
  }
  const today = newToday(p, now)
  return touchStreak({ ...p, cards, today: { ...today, newCount: today.newCount + added } }, now)
}

export function introduceGaps(p: Progress, gapIds: string[], now: Date, opts: { known?: boolean } = {}): Progress {
  const cards = { ...p.cards }
  for (const id of gapIds) cards[`${id}:prod`] ??= opts.known ? knownCard(now) : freshCard(now)
  return touchStreak({ ...p, cards }, now)
}

export function rate(p: Progress, key: CardKey, rating: Rate, now: Date): Progress {
  const card = p.cards[key]
  if (!card) return p
  const next = scheduler.next(card, now, GRADE[rating]).card
  return touchStreak({ ...p, cards: { ...p.cards, [key]: store(next, startOfDay(next.due)) } }, now)
}

/** Days until the card would return for each rating, to show on the buttons. */
export function previewDays(p: Progress, key: CardKey, now: Date): Record<Rate, number> {
  const days = (r: Rate) => {
    const card = p.cards[key]
    return card ? scheduler.next(card, now, GRADE[r]).card.scheduled_days : 1
  }
  return { again: days('again'), hard: days('hard'), good: days('good'), easy: days('easy') }
}

const idOf = (key: string) => key.slice(0, key.lastIndexOf(':'))

/** What to review now. Of a word's two cards only one comes up a day: right after the other it would be too easy. */
export function dueKeys(p: Progress, now: Date, cat: Catalog = CATALOG): CardKey[] {
  const today = startOfDay(now).getTime()
  const seen = new Set(Object.entries(p.cards).filter(([, c]) => Date.parse(c.last_review) >= today).map(([key]) => idOf(key)))
  const shown = (key: string) => {
    const id = idOf(key)
    const item = cat.items.get(id)
    return item ? !(p.settings.hideVulgar && item.label === 'vulgar') : cat.gaps.has(id)
  }
  return Object.entries(p.cards)
    .filter(([key, c]) => Date.parse(c.due) <= now.getTime() && shown(key))
    .sort(([, a], [, b]) => Date.parse(a.due) - Date.parse(b.due))
    .map(([key]) => key as CardKey)
    .filter(key => !seen.has(idOf(key)) && seen.add(idOf(key)))
}

export const newLeftToday = (p: Progress, now: Date) => Math.max(0, p.settings.newPerDay - newToday(p, now).newCount)
