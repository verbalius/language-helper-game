import type { Block, Item, Line } from '../src/content/types.ts'

export function makeBlock(id = 1): Block {
  const p = `t${String(id).padStart(2, '0')}`
  const ex = { text: 'Está bem.', meaning: 'Добре.' }
  const item = (kind: Item['kind'], n: number, extra: Partial<Item> = {}): Item => ({
    id: `${p}-${kind}-${n}`, kind, text: `${kind}${id}x${n}`, meaning: `переклад ${kind} ${id} ${n}`, example: { ...ex }, ...extra,
  })
  const you = (n: number): Line => ({ who: 'you', task: `скажи ${n}`, answer: `resposta ${n}` })
  const them = (n: number): Line => ({ who: 'them', text: `Frase ${n}.`, meaning: `Фраза ${n}.` })
  return {
    id, level: 1, title: `Блок ${id}`,
    words: Array.from({ length: 20 }, (_, n) => item('word', n, { pos: 'noun', text: `a palavra${id}x${n}` })),
    phrases: Array.from({ length: 4 }, (_, n) => item('phrase', n)),
    saying: item('saying', 0, { reviewed: false }),
    slang: [item('slang', 0, { label: 'friendly', reviewed: false }), item('slang', 1, { label: 'vulgar', reviewed: false })],
    grammar: {
      title: 'Граматика', body: ['Пояснення.'],
      gaps: Array.from({ length: 10 }, (_, n) => ({ id: `${p}-g-${n}`, text: `Eu ___ ${n}.`, answer: 'falo', meaning: `Я ${n}.` })),
    },
    conversation: [1, 2, 3, 4, 5].flatMap(n => [them(n), you(n)]),
  }
}

/** Repeatable random numbers (mulberry32). */
export function seeded(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
