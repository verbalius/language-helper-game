import { expect, test } from '@playwright/test'
import { solve } from './play.ts'

test('works without a network, including sound, and talks to no one else', async ({ page, context }) => {
  const strangers: string[] = []
  page.on('request', r => { if (!r.url().startsWith('http://localhost:4188/') && !/^(data|blob):/.test(r.url())) strangers.push(r.url()) })
  await page.goto('/#/block/1')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await expect.poll(() => page.evaluate(async () => (await (await caches.open('audio')).keys()).length), { timeout: 20_000 }).toBe(76)
  await page.reload()
  await context.setOffline(true)
  await page.goto('/#/')
  await page.reload()
  await page.goto('/#/block/1/words')
  await solve(page)
  const played = await page.evaluate(async () => {
    const url = (await (await caches.open('audio')).keys())[0]!.url
    const a = new Audio(url)
    await new Promise((ok, no) => { a.oncanplaythrough = ok; a.onerror = no; a.load() })
    return a.duration
  })
  expect(played).toBeGreaterThan(0.5)
  expect(strangers).toEqual([])
})
