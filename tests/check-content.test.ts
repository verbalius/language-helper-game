import { createHash } from 'node:crypto'
import { expect, test } from 'vitest'
import { checkContent } from '../scripts/check-content.ts'
import { toCsv } from '../scripts/export-csv.ts'
import type { Block } from '../src/content/types.ts'
import { VERBS } from '../src/content/verbs.ts'
import { makeBlock } from './fixtures.ts'

const run = (...blocks: Block[]) => checkContent(blocks, VERBS, { complete: false })
const broken = (change: (b: Block) => void) => {
  const b = makeBlock()
  change(b)
  return run(b)
}

test('a valid block has no problems', () => expect(run(makeBlock())).toEqual([]))

const cases: [string, (b: Block) => void, string][] = [
  ['19 words', b => b.words.pop(), 'block 1'],
  ['3 phrases', b => b.phrases.pop(), 'block 1'],
  ['1 slang item', b => b.slang.pop(), 'block 1'],
  ['9 gaps', b => b.grammar.gaps.pop(), 'block 1'],
  ['duplicate id', b => { b.words[1]!.id = b.words[0]!.id }, 't01-word-0'],
  ['noun without article', b => { b.words[0]!.pt = 'mesa' }, 't01-word-0'],
  ['word without pos', b => { delete b.words[0]!.pos }, 't01-word-0'],
  ['slang without label', b => { delete b.slang[0]!.label }, 't01-slang-0'],
  ['empty example', b => { b.words[0]!.example = { pt: '', uk: 'а' } }, 't01-word-0'],
  ['gap without blank', b => { b.grammar.gaps[0]!.text = 'Eu falo.' }, 't01-g-0'],
  ['short conversation', b => { b.conversation = b.conversation.filter(l => l.who === 'you') }, 'block 1'],
  ['long conversation', b => { b.conversation.push({ who: 'them', pt: 'Sim.', uk: 'Так.' }) }, 'block 1'],
  ['too few turns', b => { b.conversation[1] = { who: 'them', pt: 'Sim.', uk: 'Так.' } }, 'block 1'],
  ['options without the answer', b => { b.conversation[1] = { who: 'you', uk: 'а', answer: 'sim', options: ['não', 'já'] } }, 'block 1'],
  ['unknown verb', b => { Object.assign(b.words[0]!, { pos: 'verb', pt: 'voar' }) }, 't01-word-0'],
  ['Brazilian word', b => { b.words[0]!.example.pt = 'O trem chegou.' }, 't01-word-0'],
  ['Brazilian phrase', b => { b.words[0]!.example.pt = 'O café da manhã.' }, 't01-word-0'],
  ['Brazilian gerund', b => { b.words[0]!.example.pt = 'Estou falando contigo.' }, 't01-word-0'],
]
test.each(cases)('finds: %s', (_name, change, where) => {
  const problems = broken(change)
  expect(problems).toHaveLength(1)
  expect(problems[0]).toContain(where)
})

test('finds the same word in two blocks', () => {
  const a = makeBlock(1)
  const b = makeBlock(2)
  b.words[3]!.pt = a.words[0]!.pt
  expect(run(a, b)).toHaveLength(1)
})
test('reflexive verbs are looked up without -se', () => {
  expect(broken(b => { Object.assign(b.words[0]!, { pos: 'verb', pt: 'ficar-se' }) })).toEqual([])
})
test('the complete check wants the full totals', () => {
  expect(checkContent([makeBlock()], VERBS, { complete: true }).length).toBeGreaterThan(0)
  const all = Array.from({ length: 25 }, (_, i) => makeBlock(i + 1))
  expect(checkContent(all, VERBS, { complete: true })).toEqual([])
})
test('spreadsheet quotes awkward values', () => {
  const b = makeBlock()
  b.words[0]!.uk = 'a, "b"\nc'
  const csv = toCsv([b])
  expect(csv.startsWith('\uFEFFid,block,kind,pt,uk,')).toBe(true)
  expect(csv).toContain('"a, ""b""\nc"')
  expect(csv).toContain('t01-g-9')
  expect(csv).toContain('resposta 5')
})
test('finds a word to avoid without printing it', () => {
  const b = makeBlock()
  b.phrases[0]!.example.pt = 'Moro em Lugarejo.'
  const avoid = [createHash('sha256').update('Lugarejo').digest('hex')]
  const problems = checkContent([b], VERBS, { complete: false, avoid })
  expect(problems).toHaveLength(1)
  expect(problems[0]).toContain('t01-phrase-0')
  expect(problems[0]).not.toContain('Lugarejo')
})
test('describing something as pretty is not a gerund', () => {
  expect(broken(b => { b.words[0]!.example.pt = 'O mar está lindo.' })).toEqual([])
})

test('finds broken calls', () => {
  const reply = { answer: 'Sim.', uk: 'Так.', wrong: ['Não.', 'Sim.'] as [string, string] }
  const call = { id: 'c', level: 1 as const, title: 'Т', intro: 'І', turns: [{ pt: 'Está?', uk: 'Є?', reply }, { pt: 'Adeus.', uk: 'Бувай.', reply }] }
  const problems = checkContent([makeBlock()], VERBS, { complete: false, calls: [call] })
  expect(problems).toHaveLength(3) // Two equal replies, twice, and a last line that expects one.
  expect(toCsv([], [call])).toContain('call (them)')
})
