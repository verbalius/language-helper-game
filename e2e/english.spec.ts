import { expect, test } from '@playwright/test'
import { chooseKeyboard, enter, noSidewaysScroll, playThrough, solve, talk } from './play.ts'

const errorsOf = (page: import('@playwright/test').Page) => {
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  return errors
}
for (const native of ['uk', 'pt'] as const) {
  test(`the first English block can be finished, explained in ${native}`, async ({ page }) => {
    const errors = errorsOf(page)
    await enter(page, `/en/?native=${native}`)
    await expect(page.locator('.panel')).toBeVisible()
    await noSidewaysScroll(page)
    await page.screenshot({ path: `test-results/new/${test.info().project.name}-en-home-${native}.png`, fullPage: true })
    await page.goto('/en/#/block/1/grammar')
    await noSidewaysScroll(page)
    await page.screenshot({ path: `test-results/new/${test.info().project.name}-en-grammar-${native}.png`, fullPage: true })
    await page.locator('[data-next]').click()
    expect(await playThrough(page)).toBeGreaterThan(9)
    await page.goto('/en/#/block/1/phrases')
    expect(await playThrough(page)).toBeGreaterThan(6)
    await page.goto('/en/#/block/1/conversation')
    await talk(page, 1)
    await page.goto('/en/#/')
    await expect(page.getByRole('button', { name: /^(Блок|Bloco) 1,.*(завершено|пройдено|готов|concluído|feito)/i })).toBeVisible()
    expect(errors).toEqual([])
  })
}
test('English has a keyboard of its own', async ({ page }) => {
  await enter(page, '/en/')
  await page.goto('/en/#/block/1/phrases')
  while (await page.locator('[data-exercise=type]').count() === 0) await solve(page)
  const field = page.locator('input')
  await expect(field).toHaveAttribute('inputmode', 'none')
  await chooseKeyboard(page)
  for (const key of 'it’s') await page.locator('.board').getByRole('button', { name: key, exact: true }).click()
  await expect(field).toHaveValue('it’s')
  await noSidewaysScroll(page)
  await page.screenshot({ path: `test-results/new/${test.info().project.name}-keys-en.png` })
  await page.getByRole('button', { name: 'Enter' }).click()
  await expect(page.locator('[data-verdict]')).toBeVisible()
})
test('letters, verbs, calls and settings open', async ({ page }) => {
  const errors = errorsOf(page)
  await enter(page, '/en/?native=pt')
  for (const [path, text] of [['alphabet/1', 'three'], ['verbs', 'understand'], ['calls', 'O estafeta'], ['settings', 'Inglês']] as const) {
    await page.goto(`/en/#/${path}`)
    await expect(page.locator('main')).toContainText(text)
    await noSidewaysScroll(page)
    await page.screenshot({ path: `test-results/new/${test.info().project.name}-en-${path.replace('/', '-')}.png`, fullPage: true })
  }
  expect(errors).toEqual([])
})
