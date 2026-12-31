import { expect, type Page } from '@playwright/test'
import { BLOCKS, EXTRAS, makeCatalog } from '../src/content/index.ts'
import { extrasIn } from '../src/content/extra.ts'
import { EXTRAS as EN_EXTRAS } from '../src/courses/en/extras.ts'
import { EXTRAS as UK_EXTRAS } from '../src/courses/uk/extras.ts'
import { BLOCKS as EN_BLOCKS } from '../src/courses/en/blocks/index.ts'
import { BLOCKS as UK_BLOCKS } from '../src/courses/uk/blocks/index.ts'

/** The blocks behind the page that is open. */
const blocksOf = (page: Page) => (page.url().includes('/uk/') ? UK_BLOCKS : page.url().includes('/en/') ? EN_BLOCKS : BLOCKS)
const catalogs = new Map([
  [BLOCKS, makeCatalog(BLOCKS, EXTRAS)],
  [UK_BLOCKS, makeCatalog(UK_BLOCKS, extrasIn(UK_EXTRAS, ['pt', 'en'], 'pt'))],
  [EN_BLOCKS, makeCatalog(EN_BLOCKS, extrasIn(EN_EXTRAS, ['uk', 'pt'], 'uk'))],
])

export async function noSidewaysScroll(page: Page) {
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(extra).toBe(0)
}

/** Gets a new visitor past the welcome, as a beginner who can read. */
export async function enter(page: Page, root = '/') {
  await page.goto(`${root}#/welcome/letters`)
  await page.getByRole('button', { name: /^(Так, умію|Sim, já sei|Yes, I can)$/ }).click()
  await page.getByRole('button', { name: /^(Почати з першого блоку|Começar no primeiro bloco|Start with the first block)$/ }).click()
}

/** Touch screens ask once which keyboard to use. */
export async function chooseKeyboard(page: Page, which: 'app' | 'phone' = 'app') {
  const asked = page.locator(`[data-keyboard=${which}]`)
  if (await asked.count()) await asked.click()
}

/** Answers one exercise correctly. */
export async function solve(page: Page) {
  const { items: ITEMS, gaps: GAPS } = catalogs.get(blocksOf(page))!
  const box = page.locator('[data-exercise]')
  const type = await box.getAttribute('data-exercise')
  const id = (await box.getAttribute('data-id'))!
  const next = page.locator('[data-next]')
  if (type === 'choose') await page.getByRole('button', { name: ITEMS.get(id)!.meaning, exact: true }).click()
  if (type === 'type' || type === 'listen') await page.locator('input').fill(ITEMS.get(id)!.text)
  if (type === 'gap') await page.locator('input').fill(GAPS.get(id)!.answer)
  if (type === 'type' || type === 'listen' || type === 'gap') {
    await page.locator('input').press('Enter')
    await expect(page.locator('[data-verdict]')).toHaveAttribute('data-verdict', 'correct')
  }
  if (type === 'say' || type === 'read') await page.locator('[data-reveal]').click()
  await noSidewaysScroll(page)
  const rating = page.locator('[data-rate=good]')
  await next.or(rating).first().click()
}

/** Plays until the exercises run out. */
export async function playThrough(page: Page) {
  await expect(page.locator('[data-exercise]')).toBeVisible()
  let count = 0
  while (await page.locator('[data-exercise]').count()) {
    await solve(page)
    if (++count > 200) throw new Error('the session never ends')
  }
  return count
}

export async function talk(page: Page, blockId: number, mistakes = 0) {
  const lines = blocksOf(page).find(b => b.id === blockId)!.conversation
  for (const [i, line] of lines.entries()) {
    if (line.who !== 'you') continue
    const box = page.locator(`[data-turn="${i}"]`)
    await expect(box).toBeVisible()
    const wrong = mistakes-- > 0
    if (line.options) {
      const answer = wrong ? line.options.find(o => o !== line.answer)! : line.answer
      await box.getByRole('button', { name: answer, exact: true }).click()
    } else {
      await box.locator('input').fill(wrong ? 'xyz' : line.answer)
      await box.locator('input').press('Enter')
    }
    await noSidewaysScroll(page)
    await box.locator('[data-next]').click()
  }
}
