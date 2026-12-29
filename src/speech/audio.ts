import { itemsOf, type Block, type Call } from '../content/types.ts'

/** Every Portuguese text the game can say, once each. */
export const spokenTexts = (blocks: Block[]): string[] => [...new Set(blocks.flatMap(b => [
  ...itemsOf(b).flatMap(i => [i.pt, i.example.pt]),
  ...b.grammar.gaps.map(g => g.text.replace('___', g.answer)),
  ...b.conversation.map(l => (l.who === 'them' ? l.pt : l.answer)),
]))]

export const callTexts = (calls: Call[]): string[] => [...new Set(calls.flatMap(c => c.turns.flatMap(t => [t.pt, ...(t.reply ? [t.reply.answer] : [])])))]

/** File name made from the text itself (cyrb53), so that changed text can never play an old recording. */
export function audioName(text: string): string {
  let a = 0xdeadbeef
  let b = 0x41c6ce57
  for (const ch of new TextEncoder().encode(text.normalize('NFC'))) {
    a = Math.imul(a ^ ch, 2654435761)
    b = Math.imul(b ^ ch, 1597334677)
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909)
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36).padStart(11, '0')
}

export const audioUrl = (text: string) => `${import.meta.env.BASE_URL}audio/${audioName(text)}.mp3`

let playing: HTMLAudioElement | null = null
export function stopRecording() {
  playing?.pause()
  playing = null
}
export function playRecording(text: string) {
  stopRecording()
  playing = new Audio(audioUrl(text))
  // Browsers may refuse to play before the first tap; the listen button still works.
  playing.play().catch(() => {})
}

const kept = new Set<string>()
/** Downloads recordings once, so that they also play offline. */
export function keepAudio(texts: string[]) {
  if (!('caches' in globalThis)) return
  const queue = texts.map(audioUrl).filter(url => !kept.has(url))
  if (!queue.length) return
  queue.forEach(url => kept.add(url))
  void (async () => {
    const cache = await caches.open('audio')
    const worker = async () => {
      for (let url = queue.pop(); url; url = queue.pop()) {
        try {
          if (!(await cache.match(url))) await cache.add(url)
        } catch {
          kept.delete(url) // Tried again next time.
        }
      }
    }
    await Promise.all([worker(), worker(), worker(), worker()])
  })()
}
