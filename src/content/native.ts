import type { Letter, LetterLesson, VerbInfo } from './course.ts'
import { itemsOf, type Block, type Call, type CallScript, type CallTurn } from './types.ts'

export type Native = 'uk' | 'pt' | 'en'

const KEY = 'native-language'
/** The learner's own language: named in the address (?native=en), else remembered, else the course's first. */
export function nativeOf<N extends Native>(offered: readonly [N, ...N[]]): N {
  if (typeof location === 'undefined') return offered.find(n => n === process.env.NATIVE) ?? offered[0]
  const known = (n: string | null) => offered.find(o => o === n)
  const asked = new URLSearchParams(location.search).get('native')
  try {
    if (asked && ['uk', 'pt', 'en'].includes(asked)) {
      localStorage.setItem(KEY, asked)
      history.replaceState(history.state, '', location.pathname + location.hash)
    }
    return known(asked) ?? known(localStorage.getItem(KEY)) ?? offered[0]
  } catch {
    return known(asked) ?? offered[0] // Storage is blocked.
  }
}

/** Everything in a block that is in the learner's language, in the order of the block. */
export type BlockPack = {
  title: string
  /** The words, the phrases, the saying, the slang: 27 in all. Without a note here, none is shown. */
  items: [meaning: string, exampleMeaning: string, note?: string][]
  grammar: { title: string; body: string[]; tables?: { title: string; rows: [string, string][] }[] }
  /** What each gap sentence means. */
  gaps: string[]
  /** Only for hints that are not in the language taught, by gap number. */
  hints?: Record<number, string>
  /** For each line of the conversation, what it means or, on the learner's turn, the task. */
  conversation: string[]
}
/** `turns`: what the line means, then what the right reply means (not for the last line). */
type CallTurns = [meaning: string, reply?: string][]
export type CallPack = { title: string; intro: string; lesson?: string; turns: CallTurns; more?: MoreCallPack[] }
export type MoreCallPack = { intro?: string; turns: CallTurns }

const paired = <A, B>(where: string, a: readonly A[], b: readonly B[]): [A, B][] => {
  if (a.length !== b.length) throw new Error(`${where}: ${b.length} translations for ${a.length}`)
  return a.map((x, i) => [x, b[i]!])
}

export function blockIn(block: Block, pack: BlockPack): Block {
  const where = `block ${block.id}`
  const items = paired(`${where} items`, itemsOf(block), pack.items).map(([{ note: _, ...item }, [meaning, example, note]]) =>
    ({ ...item, meaning, example: { ...item.example, meaning: example }, ...(note && { note }) }))
  const [words, phrases] = [block.words.length, block.phrases.length]
  if (block.grammar.tables?.length !== pack.grammar.tables?.length) throw new Error(`${where}: the grammar tables differ`)
  return {
    ...block,
    title: pack.title,
    words: items.slice(0, words),
    phrases: items.slice(words, words + phrases),
    saying: items[words + phrases]!,
    slang: items.slice(words + phrases + 1),
    grammar: {
      ...block.grammar,
      ...pack.grammar,
      gaps: paired(`${where} gaps`, block.grammar.gaps, pack.gaps).map(([g, meaning], i) => ({ ...g, meaning, ...(pack.hints?.[i + 1] && { hint: pack.hints[i + 1]! }) })),
    },
    conversation: paired(`${where} conversation`, block.conversation, pack.conversation).map(([line, text]) =>
      line.who === 'them' ? { ...line, meaning: text } : { ...line, task: text }),
  }
}
export const blocksIn = (blocks: Block[], packs: BlockPack[]) => paired('blocks', blocks, packs).map(([b, p]) => blockIn(b, p))

/** Adds the extra scripts to the calls, or to their translations. */
export const withMore = <T extends object, M>(calls: Record<string, T>, more: Record<string, M[]>) => {
  const lost = Object.keys(more).find(id => !(id in calls))
  if (lost) throw new Error(`more scripts for an unknown call: ${lost}`)
  return Object.fromEntries(Object.entries(calls).map(([id, c]) => [id, more[id] ? { ...c, more: more[id] } : c])) as Record<string, T & { more?: M[] }>
}
/** The same for a course's own list of calls. */
export const callsWithMore = (calls: Call[], more: Record<string, CallScript[]>): Call[] => Object.values(withMore(Object.fromEntries(calls.map(c => [c.id, c])), more))

export const callsIn = (calls: Call[], packs: Record<string, CallPack>): Call[] =>
  calls.map(({ lesson: _, ...call }) => {
    const pack = packs[call.id]
    if (!pack) throw new Error(`call ${call.id}: no translation`)
    const { turns, more, ...rest } = pack
    const inPack = (own: CallTurn[], translated: CallTurns) => paired(`call ${call.id}`, own, translated).map(([t, [meaning, reply]]) => {
      if (Boolean(t.reply) !== Boolean(reply)) throw new Error(`call ${call.id}: "${t.text}" needs ${t.reply ? 'a' : 'no'} reply`)
      return { ...t, meaning, ...(t.reply && { reply: { ...t.reply, meaning: reply! } }) }
    })
    return {
      ...call,
      ...rest,
      turns: inPack(call.turns, turns),
      ...(call.more && { more: paired(`call ${call.id}, more scripts`, call.more, more ?? []).map(([m, p]) => ({ intro: p.intro, turns: inPack(m.turns, p.turns) })) }),
    }
  })

export const verbsIn = (verbs: VerbInfo[], meanings: Record<string, string>): VerbInfo[] =>
  verbs.map(v => {
    if (!meanings[v.inf]) throw new Error(`verb ${v.inf}: no translation`)
    return { ...v, meaning: meanings[v.inf]! }
  })

/** `letters`: the sound, what the word means and, if the letters don't show it, how it is read. The words stay, for their recordings. */
export type LessonPack = { title: string; intro: string; letters: [sound: string, meaning: string, reading?: string][] }
export const lessonsIn = (lessons: LetterLesson[], packs: LessonPack[]): LetterLesson[] =>
  paired('letter lessons', lessons, packs).map(([lesson, pack]) => ({
    title: pack.title,
    intro: pack.intro,
    letters: paired(`lesson "${lesson.title}"`, lesson.letters, pack.letters).map(([{ letter, word }, [sound, meaning, reading]]): Letter =>
      ({ letter, word, sound, meaning, ...(reading && { reading }) })),
  }))
