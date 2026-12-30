import { createReadStream, existsSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { join } from 'node:path'
import type { Plugin } from 'vite'
import { makeGameClip } from './game-clip.ts'
import { takeStore } from './store.ts'
import { TEXTS } from './texts.ts'

const LIMIT = 20_000_000 // bytes, several times the longest possible take

async function body(req: IncomingMessage): Promise<Buffer> {
  const parts: Buffer[] = []
  let size = 0
  for await (const part of req as AsyncIterable<Buffer>) {
    size += part.length
    if (size > LIMIT) throw new Error('the recording is too long')
    parts.push(part)
  }
  return Buffer.concat(parts)
}

/** Lets the page save takes on this computer: PUT /api/takes/<name>, GET /api/takes, GET /api/clips/<name>. */
export function takesApi(recordings: string, audioDir: string): Plugin {
  const store = takeStore(recordings)
  const names = new Set(TEXTS.map(t => t.name))

  async function handle(req: IncomingMessage, res: ServerResponse) {
    const [, kind, name = ''] = (req.url ?? '').split('?')[0]!.split('/')
    const json = (status: number, data: unknown) => {
      res.writeHead(status, { 'content-type': 'application/json' })
      res.end(JSON.stringify(data))
    }
    if (req.method === 'GET' && kind === 'takes' && !name) return json(200, store.names())
    if (!names.has(name)) return json(404, { error: 'the game has no such text' })
    if (req.method === 'GET' && kind === 'clips') {
      const clip = join(audioDir, `${name}.webm`)
      if (!existsSync(clip)) return json(404, { error: 'no clip yet' })
      res.writeHead(200, { 'content-type': 'audio/webm', 'cache-control': 'no-store' })
      return void createReadStream(clip).pipe(res)
    }
    if (req.method === 'PUT' && kind === 'takes') {
      store.save(name, await body(req))
      await makeGameClip(store.file(name), audioDir, name)
      return json(200, { saved: name })
    }
    json(405, { error: 'not supported' })
  }

  return {
    name: 'takes-api',
    configureServer(server) {
      server.middlewares.use('/api', (req, res) => {
        handle(req, res).catch((e: unknown) => {
          res.writeHead(500, { 'content-type': 'application/json' })
          res.end(JSON.stringify({ error: e instanceof Error ? e.message : String(e) }))
        })
      })
    },
  }
}
