import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { TEXTS } from './texts.ts'
import { readWav } from './wav.ts'

const known = new Map(TEXTS.map(t => [t.name, t.text]))

/** Full-quality takes with a list of their texts, laid out so that they can also train a voice. Nothing is ever deleted. */
export function takeStore(dir: string) {
  const file = (name: string) => join(dir, `${name}.wav`)
  const list = join(dir, 'metadata.csv')

  const write = (path: string, data: Uint8Array | string) => {
    writeFileSync(`${path}.part`, data)
    renameSync(`${path}.part`, path)
  }

  return {
    file,
    names: () => (existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.wav')).map(f => f.slice(0, -4)) : []),
    save(name: string, wav: Uint8Array) {
      const text = known.get(name)
      if (!text) throw new Error('the game has no such text')
      readWav(wav)
      mkdirSync(join(dir, 'replaced'), { recursive: true })
      if (existsSync(file(name))) renameSync(file(name), join(dir, 'replaced', `${name}-${Date.now()}.wav`))
      write(file(name), wav)
      // Keeps the lines of takes whose text has since left the game.
      const lines = existsSync(list) ? readFileSync(list, 'utf8').split('\n').filter(Boolean) : []
      write(list, [...lines.filter(l => !l.startsWith(`${name}.wav|`)), `${name}.wav|${text}`].join('\n') + '\n')
    },
  }
}
