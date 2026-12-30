/** A page that shows how far the recordings are. Run with: npm run progress. It only looks, and never starts or stops anything. */
import { execFile } from 'node:child_process'
import { createReadStream } from 'node:fs'
import { readFile, readdir, stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { promisify } from 'node:util'

const PORT = Number(process.env.PORT ?? 5191)
const LANGUAGES = [{ id: 'pt', name: 'Portuguese' }, { id: 'uk', name: 'Ukrainian' }, { id: 'en', name: 'English' }] as const
type Id = (typeof LANGUAGES)[number]['id']
type List = Record<string, { text: string; voice: string }>
const MEN = ['M02', 'voice4', 'pokka-pt-man', 'pokka-uk-man', 'pokka-en-man']
/** Speed is measured over the clips of the last minutes. */
const WINDOW = 3 * 60_000
const run = promisify(execFile)

const lists = new Map<Id, { at: number; list: Promise<List> }>()
/** Texts change now and then, so the list is made afresh every half minute. */
function wanted(id: Id) {
  const known = lists.get(id)
  if (known && Date.now() - known.at < 30_000) return known.list
  const list = run('node', [`--conditions=${id}`, 'scripts/audio-list.ts'], { maxBuffer: 1e8 }).then(r => JSON.parse(r.stdout) as List)
  lists.set(id, { at: Date.now(), list })
  list.catch(() => lists.delete(id))
  return list
}
/** The languages being recorded. With `--all` old clips are replaced, so only those newer than the start count. */
async function running(): Promise<Map<Id, number>> {
  const { stdout } = await run('ps', ['-Axo', 'etime=,command='], { maxBuffer: 1e8 })
  const jobs = stdout.split('\n').filter(l => /python/i.test(l) && l.includes('scripts/make-audio-') && !/ (?:\S*\/)?(?:ba|z)?sh /.test(l))
  return new Map(jobs.map(l => {
    const seconds = l.trim().split(' ')[0]!.split(/[-:]/).reverse().reduce((sum, n, i) => sum + Number(n) * [1, 60, 3600, 86400][i]!, 0)
    return [(/make-audio-(?:pokka|omni|reverb)\.py (uk|en|pt)/.exec(l)?.[1] ?? 'pt') as Id, l.includes(' --all') ? Date.now() - (seconds + 1) * 1000 : 0]
  }))
}
async function progress() {
  const active = await running()
  return Promise.all(LANGUAGES.map(async ({ id, name }) => {
    const list = await wanted(id)
    const since = active.get(id) ?? 0
    const files = (await readdir(`public-${id}/audio`)).filter(f => f.endsWith('.webm') && f.slice(0, -5) in list)
    const clips = (await Promise.all(files.map(async f => ({ name: f.slice(0, -5), at: await stat(`public-${id}/audio/${f}`).then(s => s.mtimeMs, () => 0) })))).filter(c => c.at >= since).sort((a, b) => b.at - a.at)
    const now = Date.now()
    const recent = clips.filter(c => now - c.at < WINDOW)
    const minutes = recent.length > 1 ? (now - recent.at(-1)!.at) / 60_000 : 0
    const total = Object.keys(list).length
    const perMinute = active.has(id) && minutes > 0.2 ? recent.length / minutes : 0
    return {
      id, name, total, done: clips.length, perMinute,
      state: clips.length === total ? 'done' : active.has(id) ? 'recording' : active.size ? 'waiting' : 'stopped',
      minutesLeft: perMinute ? (total - clips.length) / perMinute : null,
      latest: clips.slice(0, 5).map(c => ({ ...c, text: list[c.name]!.text, who: MEN.includes(list[c.name]!.voice) ? 'man' : 'woman' })),
    }
  }))
}

createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', 'http://localhost')
  const clip = /^\/audio\/(pt|uk|en)\/([0-9a-z]+)\.webm$/.exec(url.pathname)
  try {
    if (url.pathname === '/') response.setHeader('content-type', 'text/html; charset=utf-8').end(await readFile('scripts/progress.html'))
    else if (url.pathname === '/progress') response.setHeader('content-type', 'application/json').end(JSON.stringify(await progress()))
    else if (clip) {
      const file = `public-${clip[1]}/audio/${clip[2]}.webm`
      await stat(file)
      createReadStream(file).pipe(response.setHeader('content-type', 'audio/webm').setHeader('cache-control', 'no-store'))
    } else response.writeHead(404).end()
  } catch (e) {
    response.writeHead(500).end(String(e))
  }
}).listen(PORT, '127.0.0.1', () => console.log(`http://localhost:${PORT}`))
