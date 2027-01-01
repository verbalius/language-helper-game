import { scriptsOf, type Call } from '../content/types.ts'
import { PASS_MARK } from './path.ts'
import type { Progress } from './progress.ts'

export type CallLevel = 'choose' | 'write'
/** Where the best result of a call is kept, and with a script, that of the script. */
const keyOf = (call: Call, level: CallLevel, script?: number) =>
  `${call.id}${level === 'write' ? '.write' : ''}${script === undefined ? '' : `#${script + 1}`}`

const repliesIn = (call: Call, script: number) => scriptsOf(call)[script]!.turns.filter(t => t.reply).length
/** Lines needed to pass. */
export const toPass = (replies: number) => Math.ceil(replies * PASS_MARK)

function best(p: Progress, call: Call, level: CallLevel): (number | undefined)[] {
  const scores = scriptsOf(call).map((_, i) => p.calls?.[keyOf(call, level, i)])
  // Results used to be kept for the whole call. They count for its first script.
  return scores.every(s => s === undefined) ? scores.map((_, i) => (i ? undefined : p.calls?.[keyOf(call, level)])) : scores
}

export const callTried = (p: Progress, call: Call, level: CallLevel) => best(p, call, level).some(s => s !== undefined)
/** For each script of the call, whether it is passed. */
export const passedScripts = (p: Progress, call: Call, level: CallLevel) => best(p, call, level).map((s, i) => (s ?? 0) >= toPass(repliesIn(call, i)))

export function recordCall(p: Progress, call: Call, level: CallLevel, script: number, count: number): Progress {
  const calls = { ...p.calls }
  best(p, call, level).forEach((s, i) => { if (s !== undefined) calls[keyOf(call, level, i)] = s })
  for (const key of [keyOf(call, level), keyOf(call, level, script)]) calls[key] = Math.max(calls[key] ?? 0, count)
  return { ...p, calls }
}

/** Another script than the last one, and one not passed yet while there is any. */
export function nextScript(p: Progress, call: Call, last: number | undefined, random: () => number = Math.random): number {
  const count = scriptsOf(call).length
  const order = Array.from({ length: count }, (_, i) => ((last ?? -1) + 1 + i) % count)
  const open = (level: CallLevel) => { const passed = passedScripts(p, call, level); return order.find(i => !passed[i]) }
  return open('choose') ?? open('write') ?? (last === undefined ? Math.floor(random() * count) : order[0]!)
}
