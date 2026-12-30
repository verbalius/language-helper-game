import type { Gap, Item, Line } from './types.ts'

type Extra = Partial<Pick<Item, 'alts' | 'note' | 'local' | 'reviewed'>>

/** Short constructors for one block's content. `slug` becomes part of a permanent id. */
export function maker(block: number) {
  const b = `b${String(block).padStart(2, '0')}`
  return {
    word: (slug: string, pos: NonNullable<Item['pos']>, text: string, meaning: string, exPt: string, exUk: string, extra: Extra = {}): Item =>
      ({ id: `${b}-w-${slug}`, kind: 'word', pos, text, meaning, example: { text: exPt, meaning: exUk }, ...extra }),
    phrase: (slug: string, text: string, meaning: string, exPt: string, exUk: string, extra: Extra = {}): Item =>
      ({ id: `${b}-p-${slug}`, kind: 'phrase', text, meaning, example: { text: exPt, meaning: exUk }, ...extra }),
    saying: (slug: string, text: string, meaning: string, exPt: string, exUk: string, extra: Extra = {}): Item =>
      ({ id: `${b}-d-${slug}`, kind: 'saying', text, meaning, example: { text: exPt, meaning: exUk }, reviewed: false, ...extra }),
    slang: (slug: string, label: NonNullable<Item['label']>, text: string, meaning: string, exPt: string, exUk: string, extra: Extra = {}): Item =>
      ({ id: `${b}-s-${slug}`, kind: 'slang', label, text, meaning, example: { text: exPt, meaning: exUk }, reviewed: false, ...extra }),
    gap: (n: number, text: string, answer: string, meaning: string, hint?: string, alts?: string[]): Gap =>
      ({ id: `${b}-g-${n}`, text, answer, meaning, ...(hint && { hint }), ...(alts && { alts }) }),
  }
}
export const them = (text: string, meaning: string): Line => ({ who: 'them', text, meaning })
export const pick = (task: string, answer: string, ...wrong: string[]): Line => ({ who: 'you', task, answer, options: [answer, ...wrong] })
export const write = (task: string, answer: string, ...alts: string[]): Line => ({ who: 'you', task, answer, alts })
