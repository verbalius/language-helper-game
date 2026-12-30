import { expect, test } from '@playwright/test'
import { AUDIO_CACHES } from '../src/speech/cache.ts'
import { solve } from './play.ts'

const APPS = [
  { name: 'Portuguese', root: '/', cache: AUDIO_CACHES.pt.current },
  { name: 'Ukrainian', root: '/uk/', cache: AUDIO_CACHES.uk.current },
  { name: 'English', root: '/en/', cache: AUDIO_CACHES.en.current },
]
for (const { name, root, cache: AUDIO_CACHE } of APPS) test(`the ${name} app works without a network, including sound, and talks to no one else`, async ({ page, context }) => {
  const strangers: string[] = []
  page.on('request', r => { if (!r.url().startsWith('http://localhost:4188/') && !/^(data|blob):/.test(r.url())) strangers.push(r.url()) })
  await page.goto(root + '#/block/1')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await expect.poll(() => page.evaluate(async cache => (await (await caches.open(cache)).keys()).length, AUDIO_CACHE), { timeout: 20_000 }).toBeGreaterThan(70)
  await page.reload()
  await context.setOffline(true)
  await page.goto(root + '#/')
  await page.reload()
  await page.goto(root + '#/block/1/words')
  await solve(page)
  const played = await page.evaluate(async cache => {
    const url = (await (await caches.open(cache)).keys())[0]!.url
    const a = new Audio(url)
    await new Promise((ok, no) => { a.oncanplaythrough = ok; a.onerror = no; a.load() })
    return a.duration
  }, AUDIO_CACHE)
  expect(played).toBeGreaterThan(0.5)
  expect(strangers).toEqual([])
})
