export type Kind = 'word' | 'phrase' | 'saying' | 'slang'
export type Item = {
  /** Never change an id once released: learners' progress hangs on it. */
  id: string
  kind: Kind
  text: string
  meaning: string
  pos?: 'noun' | 'verb' | 'adj' | 'adv' | 'other'
  alts?: string[]
  example: { text: string; meaning: string }
  note?: string
  local?: { standard: string }
  label?: 'friendly' | 'rude' | 'vulgar'
  reviewed?: boolean
}
/** `text` contains exactly one `___`. */
export type Gap = { id: string; text: string; answer: string; alts?: string[]; meaning: string; hint?: string }
/** In `body`, *asterisks* mark the language taught. `verbs` are shown as conjugation tables in `tense`. */
export type Grammar = { title: string; body: string[]; tense?: string; verbs?: string[]; tables?: { title: string; rows: [string, string][] }[]; gaps: Gap[] }
export type Line =
  | { who: 'them'; text: string; meaning: string }
  | { who: 'you'; task: string; answer: string; alts?: string[]; options?: string[] }
export type Block = {
  id: number
  level: 1 | 2 | 3 | 4 | 5
  title: string
  words: Item[]
  phrases: Item[]
  saying: Item
  slang: Item[]
  grammar: Grammar
  conversation: Line[]
}
/** Without a `reply`, the line ends the call. */
export type CallTurn = { text: string; meaning: string; reply?: { answer: string; meaning: string; wrong: [string, string] } }
/** Another script for the same kind of call, as long as the first. */
export type CallScript = { intro?: string; turns: CallTurn[] }
export type Call = {
  /** Never change an id once released: learners' results hang on it. */
  id: string
  level: Block['level']
  title: string
  intro: string
  turns: CallTurn[]
  more?: CallScript[]
  /** Shown after the call when there is something to learn from it. */
  lesson?: string
}
/** All the scripts of a call, the first one first. */
export const scriptsOf = (c: Call): Required<CallScript>[] => [{ intro: c.intro, turns: c.turns }, ...(c.more ?? []).map(m => ({ intro: m.intro ?? c.intro, turns: m.turns }))]
export const itemsOf = (b: Block): Item[] => [...b.words, ...b.phrases, b.saying, ...b.slang]
