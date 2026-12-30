import { expect, test } from '@playwright/test'
import { enter, noSidewaysScroll, playThrough } from './play.ts'

for (const [course, root] of [['pt', '/'], ['uk', '/uk/']] as const) {
  test(`the ${course} course can be taken in English`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', e => errors.push(e.message))
    await enter(page, `${root}?native=en`)
    await expect(page.locator('html')).toHaveAttribute('lang', /^en/)
    for (const path of ['', 'block/1/grammar', 'alphabet/1', 'calls', 'verbs', 'settings']) {
      await page.goto(`${root}#/${path}`)
      await expect(page.locator('main')).toBeVisible()
      await noSidewaysScroll(page)
      await page.screenshot({ path: `test-results/new/${test.info().project.name}-${course}-in-en-${path.replaceAll('/', '-') || 'home'}.png`, fullPage: true })
    }
    await page.goto(`${root}#/block/1/grammar`)
    await page.locator('[data-next]').click()
    expect(await playThrough(page)).toBeGreaterThan(7)
    expect(errors).toEqual([])
  })
}
