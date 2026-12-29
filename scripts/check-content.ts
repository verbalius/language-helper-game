import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { CALLS } from '../src/content/calls.ts'
import { BLOCKS } from '../src/content/index.ts'
import { itemsOf, type Block, type Call } from '../src/content/types.ts'
import { VERBS } from '../src/content/verbs.ts'
import { conjugate, type Verb } from '../src/core/conjugate.ts'

const BRAZILIAN = new Set(['ônibus', 'trem', 'celular', 'banheiro', 'geladeira', 'xícara', 'sorvete'])
const NOT_GERUNDS = new Set(['lindo', 'quando'])
/** Optional private list (hashes of words to keep out of the texts), one per line. */
const AVOID_FILE = '.superpowers/avoid.txt'

type Options = { complete: boolean; avoid?: string[]; calls?: Call[] }

const words = (s: string) => s.normalize('NFC').match(/\p{L}+/gu) ?? []
const sha = (s: string) => createHash('sha256').update(s).digest('hex')

export function checkContent(blocks: Block[], verbs: Verb[], { complete, avoid = [], calls = [] }: Options): string[] {
  const problems: string[] = []
  const ids = new Set<string>()
  const wordOwner = new Map<string, string>()
  const verbNames = new Set(verbs.map(v => v.inf))
  const estar = verbs.find(v => v.inf === 'estar')
  const estarForms = new Set(['estar'])
  if (estar) for (const t of ['present', 'preterite', 'imperfect', 'future', 'conditional', 'presentSubjunctive'] as const)
    for (const { form } of conjugate(estar, t)) estarForms.add(form)

  const claimId = (id: string) => {
    if (ids.has(id)) problems.push(`${id}: duplicate id`)
    ids.add(id)
  }
  const checkLanguage = (where: string, texts: string[]) => {
    for (const text of texts) {
      const list = words(text)
      const lower = list.map(w => w.toLowerCase())
      const bad = lower.find(w => BRAZILIAN.has(w))
      if (bad) problems.push(`${where}: Brazilian word "${bad}"`)
      if (lower.join(' ').includes('café da manhã')) problems.push(`${where}: Brazilian phrase "café da manhã"`)
      const gerund = lower.find((w, i) => i > 0 && /[aei]ndo$/.test(w) && !NOT_GERUNDS.has(w) && estarForms.has(lower[i - 1]!))
      if (gerund) problems.push(`${where}: "estar" + "${gerund}" should be "estar a" + infinitive`)
      if (list.some(w => /^\p{Lu}/u.test(w) && avoid.includes(sha(w)))) problems.push(`${where}: contains a word to avoid`)
    }
  }

  for (const b of blocks) {
    const name = `block ${b.id}`
    const count = (what: string, got: number, want: number) => {
      if (got !== want) problems.push(`${name}: ${got} ${what}, expected ${want}`)
    }
    count('words', b.words.length, 20)
    count('phrases', b.phrases.length, 4)
    count('slang items', b.slang.length, 2)
    if (b.grammar.gaps.length < 10) problems.push(`${name}: ${b.grammar.gaps.length} gaps, expected at least 10`)
    if (!b.title || !b.grammar.title || !b.grammar.body.length) problems.push(`${name}: missing title or explanation`)

    for (const i of itemsOf(b)) {
      claimId(i.id)
      if (!i.pt.trim() || !i.uk.trim() || !i.example.pt.trim() || !i.example.uk.trim()) problems.push(`${i.id}: empty field`)
      if (i.kind === 'word') {
        const key = i.pt.toLowerCase()
        const owner = wordOwner.get(key)
        if (owner) problems.push(`${i.id}: "${i.pt}" is already taught in ${owner}`)
        else wordOwner.set(key, i.id)
        if (!i.pos) problems.push(`${i.id}: missing pos`)
        if (i.pos === 'noun' && !/^(o|a|os|as) /.test(i.pt)) problems.push(`${i.id}: noun without its article`)
        if (i.pos === 'verb' && !verbNames.has(i.pt.split(' ')[0]!.replace(/-se$/, ''))) problems.push(`${i.id}: verb missing from VERBS`)
      }
      if (i.kind === 'slang' && !i.label) problems.push(`${i.id}: slang without a label`)
      if (i.local && !i.local.standard) problems.push(`${i.id}: local item without the standard word`)
      checkLanguage(i.id, [i.pt, i.example.pt, i.note ?? '', ...(i.alts ?? [])])
    }
    for (const g of b.grammar.gaps) {
      claimId(g.id)
      if (g.text.split('___').length !== 2) problems.push(`${g.id}: needs exactly one ___`)
      if (!g.answer.trim() || !g.uk.trim()) problems.push(`${g.id}: empty field`)
      checkLanguage(g.id, [g.text.replace('___', g.answer)])
    }
    checkLanguage(`${name} grammar`, b.grammar.body)

    const turns = b.conversation.filter(l => l.who === 'you').length
    const lines = b.conversation.length
    if (lines < 6 || lines > 10) problems.push(`${name}: conversation has ${lines} lines, expected 6 to 10`)
    else if (turns < 5) problems.push(`${name}: ${turns} learner turns, expected at least 5`)
    b.conversation.forEach((l, n) => {
      const where = `${name} line ${n + 1}`
      if (l.who === 'you' && l.options && !l.options.includes(l.answer)) problems.push(`${where}: options don't include the answer`)
      checkLanguage(where, l.who === 'them' ? [l.pt] : [l.answer, ...(l.alts ?? [])])
    })
  }

  for (const c of calls) {
    claimId(c.id)
    if (!c.title || !c.intro) problems.push(`call ${c.id}: missing title or intro`)
    c.turns.forEach((t, n) => {
      const where = `call ${c.id} line ${n + 1}`
      const last = n === c.turns.length - 1
      if (last === Boolean(t.reply)) problems.push(`${where}: every line but the last needs a reply`)
      const replies = t.reply ? [t.reply.answer, ...t.reply.wrong] : []
      if (new Set(replies).size !== replies.length) problems.push(`${where}: two replies are the same`)
      checkLanguage(where, [t.pt, ...replies])
    })
  }

  if (complete) {
    const total = (what: string, got: number, want: number) => {
      if (got !== want) problems.push(`total: ${got} ${what}, expected ${want}`)
    }
    total('blocks', blocks.length, 25)
    total('words', wordOwner.size, 500)
    total('phrases', blocks.flatMap(b => b.phrases).length, 100)
    total('sayings', blocks.filter(b => b.saying).length, 25)
    total('slang items', blocks.flatMap(b => b.slang).length, 50)
  }
  return problems
}

if (import.meta.main) {
  const avoid = existsSync(AVOID_FILE) ? readFileSync(AVOID_FILE, 'utf8').split('\n').filter(Boolean) : []
  const problems = checkContent(BLOCKS, VERBS, { avoid, complete: process.argv.includes('--complete'), calls: CALLS })
  problems.forEach(p => console.error(p))
  console.log(problems.length ? `${problems.length} problem(s)` : `content ok: ${BLOCKS.length} block(s)`)
  process.exitCode = problems.length ? 1 : 0
}
