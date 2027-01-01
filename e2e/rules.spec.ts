import { expect, test } from '@playwright/test'
import { BLOCKS, EXTRAS } from '../src/content/index.ts'
import { enter, noSidewaysScroll, playThrough } from './play.ts'

for (const root of ['/', '/uk/', '/en/'])
  test(`all grammar rules are in one place: ${root}`, async ({ page }) => {
    await enter(page, root)
    await page.locator('a[href="#/rules"]').click()
    await expect(page.locator('[data-rule]').first()).toBeVisible()
    if (root === '/') await expect(page.locator('[data-rule]')).toHaveCount(BLOCKS.length + EXTRAS.length)
    await noSidewaysScroll(page)
    await page.locator('[data-rule="1"] summary').click()
    await expect(page.locator('[data-rule="1"] .prose')).toBeVisible()
    await expect(page.locator('[data-rule="1"] a[href="#/block/1/grammar"]')).toBeVisible()
    await page.screenshot({ path: `test-results/new/${test.info().project.name}-rules-${root.replaceAll('/', '') || 'pt'}.png` })
    const all = page.locator('main > .link')
    await all.click()
    await expect(page.locator('[data-rule] .prose')).toHaveCount(await page.locator('[data-rule]').count())
    await noSidewaysScroll(page)
    // A rule further on can be read, but its exercises wait for their block.
    await expect(page.locator('[data-rule="2"] a[href^="#/block"]')).toHaveCount(0)
    await all.click()
    await expect(page.locator('[data-rule] .prose')).toHaveCount(0)
  })

test('the app opens with a short review first, in portions, then something new', async ({ page }) => {
  await page.clock.install({ time: new Date(2026, 0, 10, 12) })
  await enter(page)
  await page.goto('/#/block/1/phrases')
  await playThrough(page)
  await page.goto('/#/block/1/grammar')
  await page.getByRole('button', { name: 'До вправ' }).click()
  await playThrough(page)
  await page.goto('/#/block/1/words')
  for (let g = 0; g < 3; g++) {
    await playThrough(page)
    const next = page.locator('[data-next]')
    if (await next.count()) await next.click()
    const more = page.getByRole('button', { name: 'Продовжити однаково' })
    if (await more.count()) await more.click()
  }
  await page.goto('/#/')
  await expect(page.locator('.today')).toHaveCount(0)
  // The app stays open overnight.
  await page.clock.setSystemTime(new Date(2026, 0, 12, 9))
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  await expect(page.locator('.today')).toContainText('Почніть із 20')
  await noSidewaysScroll(page)
  await page.screenshot({ path: `test-results/new/${test.info().project.name}-today.png` })
  await page.locator('.today a').click()
  await playThrough(page)
  await expect(page.getByRole('heading', { name: 'Частину повторено' })).toBeVisible()
  await expect(page.getByRole('link', { name: /блок/ })).toBeVisible()
  await page.screenshot({ path: `test-results/new/${test.info().project.name}-part.png` })
  await page.getByRole('button', { name: /^Ще / }).click()
  await playThrough(page)
  await expect(page.getByRole('heading', { name: 'Усе повторено' })).toBeVisible()
})
