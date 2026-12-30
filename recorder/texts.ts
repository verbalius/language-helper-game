import { CALLS } from '../src/content/index.ts'
import { BLOCKS } from '../src/content/index.ts'
import { itemsOf, scriptsOf, type Kind } from '../src/content/types.ts'
import { audioName, spokenGap } from '../src/speech/audio.ts'

/** What to record, the most natural speech first. */
export const GROUPS = {
  slang: 'Slang and sayings',
  phrase: 'Phrases',
  conversation: 'Conversations',
  call: 'Phone calls',
  word: 'Words',
  example: 'Example sentences',
  grammar: 'Grammar sentences',
}
export type Group = keyof typeof GROUPS
export type Text = { name: string; text: string; meaning: string; group: Group; from: string }

const GROUP_OF: Record<Kind, Group> = { word: 'word', phrase: 'phrase', saying: 'slang', slang: 'slang' }

/** Every text the game says, once each, under the first group it belongs to. */
export const TEXTS: Text[] = (() => {
  const all: Omit<Text, 'name'>[] = []
  for (const b of BLOCKS) {
    const from = `Block ${b.id}`
    for (const i of itemsOf(b)) {
      all.push({ text: i.text, meaning: i.meaning, group: GROUP_OF[i.kind], from })
      all.push({ text: i.example.text, meaning: i.example.meaning, group: 'example', from })
    }
    for (const g of b.grammar.gaps) all.push({ text: spokenGap(g), meaning: g.meaning, group: 'grammar', from })
    for (const l of b.conversation) all.push({ text: l.who === 'them' ? l.text : l.answer, meaning: (l.who === 'them' ? l.meaning : l.task), group: 'conversation', from })
  }
  for (const c of CALLS) for (const { turns } of scriptsOf(c)) for (const t of turns) {
    all.push({ text: t.text, meaning: t.meaning, group: 'call', from: c.title })
    if (t.reply) all.push({ text: t.reply.answer, meaning: t.reply.meaning, group: 'call', from: c.title })
  }
  const order = Object.keys(GROUPS)
  const texts = new Map<string, Text>()
  for (const t of all.toSorted((a, b) => order.indexOf(a.group) - order.indexOf(b.group))) {
    const name = audioName(t.text)
    if (!texts.has(name)) texts.set(name, { name, ...t })
  }
  return [...texts.values()]
})()
