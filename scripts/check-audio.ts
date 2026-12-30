import { readdirSync, statSync } from 'node:fs'
import { COURSE } from '../src/content/index.ts'
import { CAST } from './cast.ts'

/** Every text has a recording and none is left over: npm run check:audio:pt, npm run check:audio:uk */
const folder = `public-${COURSE.id}/audio`
const clips = new Set(readdirSync(folder).filter(f => f.endsWith('.webm') && statSync(`${folder}/${f}`).size >= 1000).map(f => f.slice(0, -5)))
const missing = Object.entries(CAST).filter(([name]) => !clips.has(name))
const extra = [...clips].filter(name => !(name in CAST))
missing.slice(0, 20).forEach(([, line]) => console.error(`no recording: ${line.text}`))
extra.slice(0, 20).forEach(name => console.error(`belongs to no text: ${folder}/${name}.webm`))
console.log(missing.length || extra.length ? `${missing.length} missing, ${extra.length} left over` : `audio ok: ${clips.size} clip(s)`)
process.exitCode = missing.length || extra.length ? 1 : 0
