import type { Gap, Item, Line } from './types.ts'

type Extra = Partial<Pick<Item, 'alts' | 'note' | 'local' | 'reviewed'>>

/** Short constructors for one block's content. `slug` becomes part of a permanent id. */
export function maker(block: number) {
  const b = `b${String(block).padStart(2, '0')}`
  return {
    word: (slug: string, pos: NonNullable<Item['pos']>, pt: string, uk: string, exPt: string, exUk: string, extra: Extra = {}): Item =>
      ({ id: `${b}-w-${slug}`, kind: 'word', pos, pt, uk, example: { pt: exPt, uk: exUk }, ...extra }),
    phrase: (slug: string, pt: string, uk: string, exPt: string, exUk: string, extra: Extra = {}): Item =>
      ({ id: `${b}-p-${slug}`, kind: 'phrase', pt, uk, example: { pt: exPt, uk: exUk }, ...extra }),
    saying: (slug: string, pt: string, uk: string, exPt: string, exUk: string, extra: Extra = {}): Item =>
      ({ id: `${b}-d-${slug}`, kind: 'saying', pt, uk, example: { pt: exPt, uk: exUk }, reviewed: false, ...extra }),
    slang: (slug: string, label: NonNullable<Item['label']>, pt: string, uk: string, exPt: string, exUk: string, extra: Extra = {}): Item =>
      ({ id: `${b}-s-${slug}`, kind: 'slang', label, pt, uk, example: { pt: exPt, uk: exUk }, reviewed: false, ...extra }),
    gap: (n: number, text: string, answer: string, uk: string, hint?: string, alts?: string[]): Gap =>
      ({ id: `${b}-g-${n}`, text, answer, uk, ...(hint && { hint }), ...(alts && { alts }) }),
  }
}
export const them = (pt: string, uk: string): Line => ({ who: 'them', pt, uk })
export const pick = (uk: string, answer: string, ...wrong: string[]): Line => ({ who: 'you', uk, answer, options: [answer, ...wrong] })
export const write = (uk: string, answer: string, ...alts: string[]): Line => ({ who: 'you', uk, answer, alts })
