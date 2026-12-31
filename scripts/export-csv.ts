import { writeFileSync } from 'node:fs'
import { CALLS, EXTRAS } from '../src/content/index.ts'
import { BLOCKS } from '../src/content/index.ts'
import type { Extra } from '../src/content/extra.ts'
import { itemsOf, scriptsOf, type Block, type Call } from '../src/content/types.ts'

const COLUMNS = ['id', 'block', 'kind', 'pt', 'uk', 'example_pt', 'example_uk', 'label', 'local_standard', 'reviewed', 'comment']
const cell = (v: unknown) => {
  const s = v === undefined ? '' : String(v)
  return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s
}

export function toCsv(blocks: Block[], calls: Call[] = [], extras: Extra[] = []): string {
  const rows: unknown[][] = [COLUMNS]
  for (const b of blocks) {
    for (const i of itemsOf(b))
      rows.push([i.id, b.id, i.kind, i.text, i.meaning, i.example.text, i.example.meaning, i.label, i.local?.standard, i.reviewed, ''])
    for (const g of b.grammar.gaps) rows.push([g.id, b.id, 'gap', g.text.replace('___', `[${g.answer}]`), g.meaning, '', '', '', '', '', ''])
    b.conversation.forEach((l, n) =>
      rows.push([`b${b.id}-line-${n + 1}`, b.id, `conversation (${l.who})`, l.who === 'them' ? l.text : l.answer, (l.who === 'them' ? l.meaning : l.task), '', '', '', '', '', '']))
  }
  for (const x of extras) for (const g of x.gaps) rows.push([g.id, x.after, 'gap', g.text.replace('___', `[${g.answer}]`), g.meaning, '', '', '', '', '', ''])
  for (const c of calls) scriptsOf(c).forEach(({ turns }, s) => turns.forEach((t, n) => {
    const line = (who: string, text: string, meaning: string) => rows.push([`${c.id}${s ? `-script${s + 1}` : ''}-${n + 1}`, '', `call (${who})`, text, meaning, '', '', '', '', '', ''])
    line('them', t.text, t.meaning)
    if (t.reply) {
      line('you', t.reply.answer, t.reply.meaning)
      t.reply.wrong.forEach(w => line('wrong reply', w, ''))
    }
  }))
  return '\uFEFF' + rows.map(r => r.map(cell).join(',')).join('\r\n') + '\r\n'
}

if (import.meta.main) {
  writeFileSync('content-review.csv', toCsv(BLOCKS, CALLS, EXTRAS))
  console.log('wrote content-review.csv')
}
