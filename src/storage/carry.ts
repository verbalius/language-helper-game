import { isNew, type Progress } from '../core/progress.ts'
import type { Native } from '../content/native.ts'
import { readBackup } from './backup.ts'

/** What goes along to the home screen: iPhones give the game there a storage of its own, empty at first. */
export type Luggage = { course: Native; native: Native; saves: Partial<Record<Native, Progress>> }

const round = (n: number) => Math.round(n * 1000) / 1000
/** Shorter numbers and times: all of it has to fit into an address. */
const light = (p: Progress): Progress => ({
  ...p,
  rev: 0,
  cards: Object.fromEntries(Object.entries(p.cards).map(([key, c]) => [key, {
    ...c, stability: round(c.stability), difficulty: round(c.difficulty),
    due: c.due.replace(/\.\d+Z$/, 'Z'), last_review: c.last_review.replace(/\.\d+Z$/, 'Z'),
  }])),
})

const through = async (bytes: Uint8Array<ArrayBuffer>, change: CompressionStream | DecompressionStream) =>
  new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(change)).arrayBuffer())

export async function pack({ saves, ...rest }: Luggage): Promise<string> {
  const json = JSON.stringify({ ...rest, saves: Object.fromEntries(Object.entries(saves).map(([course, p]) => [course, light(p)])) })
  const bytes = await through(new TextEncoder().encode(json), new CompressionStream('deflate-raw'))
  let text = ''
  for (const b of bytes) text += String.fromCharCode(b)
  return btoa(text).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}

const COURSES = ['uk', 'pt', 'en'] as const
/** Nothing for a damaged address. Every save is checked as strictly as a backup file. */
export async function unpack(text: string): Promise<Luggage | undefined> {
  try {
    const bytes = Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0))
    const data = JSON.parse(new TextDecoder().decode(await through(bytes, new DecompressionStream('deflate-raw')))) as Record<string, unknown>
    const course = COURSES.find(c => c === data.course)
    const native = COURSES.find(c => c === data.native)
    if (!course || !native) return undefined
    const saves: Luggage['saves'] = {}
    for (const c of COURSES) {
      const save = (data.saves as Record<string, object> | undefined)?.[c]
      const read = save && readBackup(JSON.stringify({ ...save, course: c }), c)
      if (read?.ok && !isNew(read.progress)) saves[c] = read.progress
    }
    return { course, native, saves }
  } catch {
    return undefined
  }
}
