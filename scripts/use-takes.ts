import { existsSync, statSync } from 'node:fs'
import { makeGameClip } from '../recorder/game-clip.ts'
import { takeStore } from '../recorder/store.ts'
import { TEXTS } from '../recorder/texts.ts'

/** Puts personal recordings that are newer than the game's clip into the game. */
const store = takeStore('recordings')
const taken = new Set(store.names())
const clip = (name: string) => `public-pt/audio/${name}.webm`
const stale = TEXTS.filter(t => taken.has(t.name) && (!existsSync(clip(t.name)) || statSync(clip(t.name)).mtimeMs < statSync(store.file(t.name)).mtimeMs))
for (const { name } of stale) await makeGameClip(store.file(name), 'public-pt/audio', name)
console.log(`${stale.length} personal recordings put into the game, ${taken.size} in total`)
