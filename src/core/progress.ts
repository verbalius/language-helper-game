import type { PhoneLine } from './phone.ts'

export const STEPS = ['words', 'grammar', 'phrases', 'conversation'] as const
export type Step = (typeof STEPS)[number]
export type CardKey = `${string}:prod` | `${string}:rec`
export type StoredCard = {
  due: string
  last_review: string
  stability: number
  difficulty: number
  scheduled_days: number
  learning_steps: number
  reps: number
  lapses: number
  state: 0 | 1 | 2 | 3
}
/** Built-in recordings, or the device's own voice, which saves downloading them. */
export type Sound = 'recorded' | 'device'
/** For typed answers: the game's own keys, or the keyboard of the phone. */
export type Keyboard = 'app' | 'phone'
export type Progress = {
  version: 1
  /** Goes up with every save, so that an older tab can't overwrite a newer one. */
  rev: number
  cards: Record<string, StoredCard>
  blocks: Record<number, { stepsDone: Step[]; completedAt?: string }>
  today: { day: string; newCount: number }
  streak: { count: number; lastDay: string | null }
  settings: { newPerDay: number; hideVulgar: boolean; sound?: Sound; phoneLine?: PhoneLine; latinHidden?: boolean; /** No longer used, but older backups have it. */ ownKeyboard?: boolean; /** Asked once, on touch screens. */ keyboard?: Keyboard; drive?: 'on' | 'off' }
  /** Best number of understood lines in each phone call. */
  calls?: Record<string, number>
  /** Alphabet lessons finished. */
  alphabet?: number
  /** What the learner said on the first visit. */
  lettersKnown?: boolean
  /** The first visit is over. */
  welcomed?: boolean
  /** The block to begin with, found by the level check. Those before it are open too. */
  startBlock?: number
  lastBackupAt?: string
}

export const emptyProgress = (): Progress => ({
  version: 1,
  rev: 0,
  cards: {},
  blocks: {},
  today: { day: '', newCount: 0 },
  streak: { count: 0, lastDay: null },
  settings: { newPerDay: 15, hideVulgar: false },
})

/** Nothing learned and nothing chosen yet. */
export const isNew = (p: Progress) => !p.welcomed && !p.alphabet && !Object.keys(p.cards).length && !Object.keys(p.blocks).length && !Object.keys(p.calls ?? {}).length

const pad = (n: number) => String(n).padStart(2, '0')
export const localDay = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const startOfDay = (d: Date, plusDays = 0) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + plusDays)
