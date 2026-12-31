import { expect, test, type Page } from '@playwright/test'
import { enter } from './play.ts'

test.beforeEach(() => test.skip(test.info().project.name === 'phone', 'touch screens have no hover'))

/** Every button and link that shows on the page answers the mouse; returns how many there were. */
async function allAnswer(page: Page) {
  const buttons = page.locator('button:enabled:visible, a:visible, summary:visible, .choice label:not(:has(:disabled)):visible, .start-extras span.btn:visible')
  await expect(buttons.first()).toBeVisible()
  const look = (el: Element) => [el, ...el.querySelectorAll('svg')].map(e => { const s = getComputedStyle(e); return [s.scale, s.backgroundColor, s.boxShadow, s.color, s.borderColor].join() }).join('|')
  const count = Math.min(await buttons.count(), 40)
  for (let i = 0; i < count; i++) {
    const button = buttons.nth(i)
    // Again if the page moved meanwhile, as when the browser's voices arrive late.
    await expect(async () => {
      await page.mouse.move(0, 0)
      await button.scrollIntoViewIfNeeded({ timeout: 1000 })
      const before = await button.evaluate(look)
      await button.hover({ timeout: 1000 })
      expect(await button.evaluate(look), await button.evaluate(e => e.outerHTML.slice(0, 160))).not.toBe(before)
    }).toPass({ timeout: 4000 })
  }
  return count
}

test('the start screen and the voice page answer the mouse', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => addEventListener('DOMContentLoaded', () => document.head.insertAdjacentHTML('beforeend', '<style>*{transition:none!important}</style>')))
  await page.goto('/')
  expect(await allAnswer(page)).toBeGreaterThan(3)
  await page.screenshot({ path: 'test-results/new/hover-start.png' })
  await page.goto('/donate-voice.html')
  expect(await allAnswer(page)).toBeGreaterThan(2)
})

for (const hash of ['#/', '#/settings', '#/calls', '#/alphabet', '#/alphabet/1', '#/block/1', '#/block/1/words', '#/block/1/grammar', '#/verbs', '#/welcome/letters', '#/welcome/level', '#/welcome/check']) test(`everything to press on ${hash} answers the mouse`, async ({ page }) => {
  await page.addInitScript(() => addEventListener('DOMContentLoaded', () => document.head.insertAdjacentHTML('beforeend', '<style>*{transition:none!important}</style>')))
  await enter(page, '/uk/')
  await page.goto('/uk/' + hash)
  await page.reload()
  expect(await allAnswer(page)).toBeGreaterThan(0)
  await page.screenshot({ path: `test-results/new/hover${hash.replaceAll('/', '-').replace('#', '')}.png` })
})

test('nothing grows for people who asked for less motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const flag = page.locator('[data-course=uk]')
  await flag.hover()
  await expect(flag).toHaveCSS('scale', 'none')
})
