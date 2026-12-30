/** Checks one block and its translation while it is being written: node scripts/check-one.ts <course> <native> <number>, or calls instead of a number. */
import { blockIn, callsIn, type BlockPack } from '../src/content/native.ts'
import { VERBS as EN } from '../src/courses/en/verb-list.ts'
import { checkContent } from './check-content.ts'
import { portugueseProblems } from './language-checks.ts'

const [course, native, n] = process.argv.slice(2) as ['pt' | 'uk' | 'en', 'uk' | 'pt' | 'en', string]
/** The titles and the second column of tables show the language taught without asterisks. */
const withoutForms = (pack: BlockPack) => ({ ...pack, grammar: { ...pack.grammar, tables: pack.grammar.tables?.map(t => t.rows.map(([about]) => about)) } })
const root = `../src/courses/${course}`
const problems: string[] = []
if (n === 'calls') {
  const { CALLS } = await import(`${root}/calls.ts`)
  if (course === 'en') problems.push(...checkContent([], [], { complete: false, calls: CALLS, course }))
  callsIn(CALLS, (await import(`${root}/natives/${native}/calls.ts`)).CALLS)
} else {
  const b = `b${n!.padStart(2, '0')}`
  const block = (await import(`${root}/blocks/${b}.ts`))[b]
  if (course === 'en') problems.push(...checkContent([block], EN, { complete: false, course }))
  const pack = (await import(`${root}/natives/${native}/${b}.ts`))[b]
  const told = blockIn(block, pack)
  if (native === 'pt') JSON.stringify(told, (_, v) => (typeof v === 'string' && problems.push(...portugueseProblems(v)), v))
  if (native === 'en' && /[а-яіїєґ]/i.test(JSON.stringify(withoutForms(pack)).replaceAll(/\*[^*]*\*/g, ''))) problems.push('Cyrillic outside *asterisks*')
}
problems.forEach(p => console.error(p))
console.log(problems.length ? `${problems.length} problem(s)` : 'ok')
process.exitCode = problems.length ? 1 : 0
