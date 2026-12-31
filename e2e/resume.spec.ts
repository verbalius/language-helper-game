import { expect, test, type Page } from '@playwright/test'
import { BLOCKS } from '../src/content/index.ts'
import { enter, solve } from './play.ts'

const words = BLOCKS[0]!.words
const now = (page: Page) => page.locator('[data-exercise]').evaluate(e => `${(e as HTMLElement).dataset.exercise} ${(e as HTMLElement).dataset.id}`)
/** Closes the game and opens the block again with the button on the start page. */
async function reopen(page: Page) {
  await page.waitForTimeout(300)
  await page.goto('about:blank')
  await page.goto('/#/')
  await page.getByRole('link', { name: /^(Почати|Продовжити) блок$/ }).click()
}
const solveAll = async (page: Page, until: () => Promise<boolean>) => { for (let i = 0; i < 80 && !(await until()); i++) await solve(page) }

test('a block goes on from the very exercise where it was left', async ({ page }) => {
  await enter(page)
  await page.goto('/#/block/1/words')
  for (let i = 0; i < 9; i++) await solve(page)
  const left = await now(page)
  const bar = await page.getByRole('progressbar').getAttribute('aria-valuenow')
  await reopen(page)
  await expect(page.locator('[data-exercise]')).toBeVisible()
  expect(await now(page)).toBe(left)
  expect(await page.getByRole('progressbar').getAttribute('aria-valuenow')).toBe(bar)
})

test('words marked as known do not come back after reopening', async ({ page }) => {
  await enter(page)
  await page.goto('/#/block/1/words')
  const known = page.getByRole('button', { name: 'Я це вже знаю' })
  for (let i = 0; i < 2; i++) await known.click()
  const skipped = words.slice(0, 2).map(w => w.id)
  // Also where the place itself is lost, as on another device.
  await page.waitForTimeout(300)
  await page.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.includes('-place-')) localStorage.removeItem(k) })
  await reopen(page)
  const seen: string[] = []
  await expect(page.locator('[data-exercise]')).toBeVisible()
  while (await page.locator('[data-exercise]').count()) {
    seen.push((await now(page)).split(' ')[1]!)
    await solve(page)
  }
  expect(seen.length).toBeGreaterThan(10)
  expect(seen.filter(id => skipped.includes(id))).toEqual([])
})

test('leaving during the last practice does not start the block from its first words', async ({ page }) => {
  test.setTimeout(90_000)
  await enter(page)
  await page.goto('/#/block/1/words')
  const known = page.getByRole('button', { name: 'Я це вже знаю' })
  for (let g = 0; g < 3; g++) {
    for (let i = 0; i < 5; i++) await known.click()
    await page.locator('[data-next]').click()
  }
  await solveAll(page, async () => (await now(page)).startsWith('type'))
  for (const lost of [false, true]) {
    await page.waitForTimeout(300)
    if (lost) await page.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.includes('-place-')) localStorage.removeItem(k) })
    await reopen(page)
    await expect(page.locator('[data-exercise]')).toBeVisible()
    expect(words.slice(15).map(w => w.id)).toContain((await now(page)).split(' ')[1])
  }
})

test('grammar and the conversation go on too, and a finished one starts afresh', async ({ page }) => {
  await enter(page)
  await page.goto('/#/block/1/grammar')
  await page.locator('[data-next]').click()
  for (let i = 0; i < 3; i++) await solve(page)
  const left = await now(page)
  await page.goto('about:blank')
  await page.goto('/#/block/1/grammar')
  await expect(page.locator('[data-exercise]')).toBeVisible()
  expect(await now(page)).toBe(left)
  while (await page.locator('[data-exercise]').count()) await solve(page)
  await page.goto('about:blank')
  await page.goto('/#/block/1/grammar')
  await expect(page.locator('.prose')).toBeVisible()
})
