import { expect, test } from '@playwright/test'

test('recordings play by default; the device voice downloads none and is remembered', async ({ page }) => {
  const files: string[] = []
  page.on('response', r => { if (r.url().endsWith('.webm')) files.push(`${r.status()} ${r.headers()['content-type']}`) })
  await page.goto('/#/block/1/words')
  await page.getByRole('button', { name: 'Прослухати', exact: true }).click()
  await expect.poll(() => files.length).toBeGreaterThan(0)
  expect(files[0]).toMatch(/^20[06] (audio|video)\/webm/)

  await page.goto('/#/settings')
  const device = page.getByRole('radio', { name: /Голос пристрою/ })
  await expect(device).toBeEnabled()
  await device.check()
  await page.waitForTimeout(300)
  await page.reload()
  await expect(device).toBeChecked()
  await page.waitForLoadState('networkidle') // Late downloads from before the change do not count.
  files.length = 0
  await page.goto('/#/block/1/words')
  await page.getByRole('button', { name: 'Прослухати', exact: true }).click()
  await page.waitForTimeout(500)
  expect(files).toEqual([])
})
test.describe('Firefox', () => {
  test.use({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:145.0) Gecko/20100101 Firefox/145.0' })
  test('the device voice is not offered where it would speak English', async ({ page }) => {
    await page.goto('/#/settings')
    await expect(page.getByRole('radio', { name: /Записи в грі/ })).toBeChecked()
    await page.waitForTimeout(500)
    await expect(page.getByRole('radio', { name: /Голос пристрою/ })).toBeDisabled()
  })
})
