import { writeFileSync } from 'node:fs'
import { CALLS } from '../src/content/calls.ts'
import { BLOCKS } from '../src/content/index.ts'
import { itemsOf, type Block, type Call } from '../src/content/types.ts'

const COLUMNS = ['id', 'block', 'kind', 'pt', 'uk', 'example_pt', 'example_uk', 'label', 'local_standard', 'reviewed', 'comment']
const cell = (v: unknown) => {
  const s = v === undefined ? '' : String(v)
  return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s
}

export function toCsv(blocks: Block[], calls: Call[] = []): string {
  const rows: unknown[][] = [COLUMNS]
  for (const b of blocks) {
    for (const i of itemsOf(b))
      rows.push([i.id, b.id, i.kind, i.pt, i.uk, i.example.pt, i.example.uk, i.label, i.local?.standard, i.reviewed, ''])
    for (const g of b.grammar.gaps) rows.push([g.id, b.id, 'gap', g.text.replace('___', `[${g.answer}]`), g.uk, '', '', '', '', '', ''])
    b.conversation.forEach((l, n) =>
      rows.push([`b${b.id}-line-${n + 1}`, b.id, `conversation (${l.who})`, l.who === 'them' ? l.pt : l.answer, l.uk, '', '', '', '', '', '']))
  }
  for (const c of calls) c.turns.forEach((t, n) => {
    const line = (who: string, pt: string, uk: string) => rows.push([`${c.id}-${n + 1}`, '', `call (${who})`, pt, uk, '', '', '', '', '', ''])
    line('them', t.pt, t.uk)
    if (t.reply) {
      line('you', t.reply.answer, t.reply.uk)
      t.reply.wrong.forEach(w => line('wrong reply', w, ''))
    }
  })
  return '\uFEFF' + rows.map(r => r.map(cell).join(',')).join('\r\n') + '\r\n'
}

if (import.meta.main) {
  writeFileSync('content-review.csv', toCsv(BLOCKS, CALLS))
  console.log('wrote content-review.csv')
}
