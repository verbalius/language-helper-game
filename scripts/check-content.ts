import { existsSync, readFileSync } from 'node:fs'
import { BLOCKS, CALLS, COURSE, EXTRAS, VERBS } from '../src/content/index.ts'
import type { Course, VerbInfo } from '../src/content/course.ts'
import type { Extra } from '../src/content/extra.ts'
import { itemsOf, scriptsOf, type Block, type Call, type Gap } from '../src/content/types.ts'
import { englishProblems, portugueseProblems, ukrainianProblems } from './language-checks.ts'

/** Optional private list (hashes of words to keep out of the texts), one per line. */
const AVOID_FILE = '.superpowers/avoid.txt'

type Options = { complete: boolean; avoid?: string[]; calls?: Call[]; extras?: Extra[]; course?: Course['id'] }

export function checkContent(blocks: Block[], verbs: Pick<VerbInfo, 'inf'>[], { complete, avoid = [], calls = [], extras = [], course = 'pt' }: Options): string[] {
  const problems: string[] = []
  const ids = new Set<string>()
  const wordOwner = new Map<string, string>()
  const verbNames = new Set(verbs.map(v => v.inf))

  const claimId = (id: string) => {
    if (ids.has(id)) problems.push(`${id}: duplicate id`)
    ids.add(id)
  }
  const checkLanguage = (where: string, texts: string[]) => {
    for (const text of texts)
      for (const problem of course === 'uk' ? ukrainianProblems(text) : course === 'en' ? englishProblems(text) : portugueseProblems(text, avoid)) problems.push(`${where}: ${problem}`)
  }
  /** Explanations, where *asterisks* mark the language taught. */
  const checkExplanation = (where: string, texts: string[]) => {
    if (course === 'pt') return checkLanguage(where, texts)
    if (course === 'en') return checkLanguage(where, texts.flatMap(text => text.split('*').filter((_, i) => i % 2)))
    texts.forEach(text => text.split('*').forEach((part, i) => {
      if (i % 2) checkLanguage(where, [part])
      else for (const problem of portugueseProblems(part, avoid)) problems.push(`${where}: ${problem}`)
    }))
  }

  const checkGaps = (gaps: Gap[]) => {
    for (const g of gaps) {
      claimId(g.id)
      if (g.text.split('___').length !== 2) problems.push(`${g.id}: needs exactly one ___`)
      if (course === 'uk') checkExplanation(g.id, [g.meaning])
      if (!g.answer.trim() || !g.meaning.trim()) problems.push(`${g.id}: empty field`)
      checkLanguage(g.id, [g.text.replace('___', g.answer)])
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
      if (!i.text.trim() || !i.meaning.trim() || !i.example.text.trim() || !i.example.meaning.trim()) problems.push(`${i.id}: empty field`)
      if (i.kind === 'word') {
        const key = i.text.toLowerCase()
        const owner = wordOwner.get(key)
        if (owner) problems.push(`${i.id}: "${i.text}" is already taught in ${owner}`)
        else wordOwner.set(key, i.id)
        if (!i.pos) problems.push(`${i.id}: missing pos`)
        if (course === 'pt' && i.pos === 'noun' && !/^(o|a|os|as) /.test(i.text)) problems.push(`${i.id}: noun without its article`)
        if (i.pos === 'verb' && !verbNames.has(i.text.split(' ')[0]!.replace(/-se$/, ''))) problems.push(`${i.id}: verb missing from VERBS`)
      }
      if (i.kind === 'slang' && !i.label) problems.push(`${i.id}: slang without a label`)
      if (i.local && !i.local.standard) problems.push(`${i.id}: local item without the standard word`)
      checkLanguage(i.id, [i.text, i.example.text, ...(i.alts ?? [])])
      checkExplanation(i.id, [i.note ?? '', ...(course === 'uk' ? [i.meaning, i.example.meaning] : [])])
    }
    checkGaps(b.grammar.gaps)
    checkExplanation(`${name} grammar`, b.grammar.body)

    const turns = b.conversation.filter(l => l.who === 'you').length
    const lines = b.conversation.length
    if (lines < 6 || lines > 10) problems.push(`${name}: conversation has ${lines} lines, expected 6 to 10`)
    else if (turns < 5) problems.push(`${name}: ${turns} learner turns, expected at least 5`)
    b.conversation.forEach((l, n) => {
      const where = `${name} line ${n + 1}`
      if (l.who === 'you' && l.options && !l.options.includes(l.answer)) problems.push(`${where}: options don't include the answer`)
      checkLanguage(where, l.who === 'them' ? [l.text] : [l.answer, ...(l.alts ?? [])])
    })
  }

  for (const x of extras) {
    if (x.gaps.length < 10) problems.push(`${x.id}: ${x.gaps.length} gaps, expected at least 10`)
    if (!x.title || !x.body.length) problems.push(`${x.id}: missing title or explanation`)
    if (!blocks.some(b => b.id === x.after)) problems.push(`${x.id}: no block ${x.after}`)
    for (const v of x.verbs ?? []) if (!verbNames.has(v)) problems.push(`${x.id}: ${v} is missing from VERBS`)
    checkGaps(x.gaps)
    checkExplanation(x.id, x.body)
    checkLanguage(x.id, (x.tables ?? []).flatMap(t => t.rows.flat()))
  }

  for (const c of calls) {
    claimId(c.id)
    if (!c.title || !c.intro) problems.push(`call ${c.id}: missing title or intro`)
    scriptsOf(c).forEach(({ turns }, s) => turns.forEach((t, n) => {
      const where = `call ${c.id}${s ? ` script ${s + 1}` : ''} line ${n + 1}`
      // The best result is shown for the call as a whole, so all its scripts must be equally long.
      if (turns.length !== c.turns.length) problems.push(`${where}: not as long as the first script`)
      const last = n === turns.length - 1
      if (last === Boolean(t.reply)) problems.push(`${where}: every line but the last needs a reply`)
      const replies = t.reply ? [t.reply.answer, ...t.reply.wrong] : []
      if (new Set(replies).size !== replies.length) problems.push(`${where}: two replies are the same`)
      checkLanguage(where, [t.text, ...replies])
    }))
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
  const problems = checkContent(BLOCKS, VERBS, { avoid, complete: process.argv.includes('--complete'), calls: CALLS, extras: EXTRAS, course: COURSE.id })
  problems.forEach(p => console.error(p))
  console.log(problems.length ? `${problems.length} problem(s)` : `content ok: ${BLOCKS.length} block(s)`)
  process.exitCode = problems.length ? 1 : 0
}
