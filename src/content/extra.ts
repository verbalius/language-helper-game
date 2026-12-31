import type { Native } from './native.ts'
import type { Grammar } from './types.ts'

/** A lesson on changing words, outside the 25 blocks. It opens once block `after` is finished. */
export type Extra = Grammar & {
  /** Never change an id once released: learners' progress hangs on it. */
  id: string
  after: number
}
type Told = { title: string; body: string[]; tables?: string[] }
/** A lesson with its explanations in both languages it is taught in. */
export type ExtraSource<N extends Native> = {
  id: string
  after: number
  tense?: string
  verbs?: string[]
  /** The rows are in the language taught; the titles come with the explanations. */
  tables?: [string, string][][]
  told: Record<N, Told>
  /** In the order they are practised, as some of them tell a story. An empty hint shows none. Meanings: in the course's first language, then in the second. */
  gaps: [text: string, answer: string, hint: string, first: string, second: string, alts?: string[]][]
}

export const extrasIn = <N extends Native>(sources: ExtraSource<N>[], natives: readonly [N, N], native: N): Extra[] =>
  sources.map(({ told, tables, gaps, ...lesson }) => {
    const { title, body, tables: titles = [] } = told[native]
    if (titles.length !== (tables?.length ?? 0)) throw new Error(`${lesson.id}: every table needs a title`)
    return {
      ...lesson,
      title,
      body,
      ...(tables && { tables: tables.map((rows, i) => ({ title: titles[i]!, rows })) }),
      gaps: gaps.map(([text, answer, hint, first, second, alts], i) => ({
        id: `${lesson.id}-g-${i + 1}`, text, answer, meaning: native === natives[0] ? first : second, ...(hint && { hint }), ...(alts && { alts }),
      })),
    }
  })
