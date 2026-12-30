import { expect, test } from '@playwright/test'
import { enter, noSidewaysScroll, talk } from './play.ts'

const finished = /^Блок 1, .*пройдено/

test('backup, loss and restore', async ({ page }) => {
  await page.goto('/#/block/1/conversation')
  await talk(page, 1)
  await page.goto('/#/settings')
  await noSidewaysScroll(page)
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Зберегти копію' }).click()
  const file = await (await download).path()

  await page.goto('about:blank')
  await page.goto('/icon.svg')
  await page.evaluate(() => new Promise(done => { indexedDB.deleteDatabase('learn-pt').onsuccess = done }))
  await enter(page)
  await expect(page.getByRole('button', { name: /^Блок 1, .*відкрито/ })).toBeVisible()

  await page.goto('/#/settings')
  page.on('dialog', d => d.accept())
  const input = page.locator('input[type=file]')
  await input.setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"version":1}') })
  await expect(page.getByRole('alert')).toContainText('пошкоджений')
  await page.goto('/#/')
  await expect(page.getByRole('button', { name: /^Блок 1, .*відкрито/ })).toBeVisible()

  await page.goto('/#/settings')
  await input.setInputFiles({ name: 'ok.json', mimeType: 'application/json', buffer: (await import('node:fs')).readFileSync(file) })
  await expect(page.getByRole('status')).toContainText('відновлено')
  await page.goto('/#/')
  await expect(page.getByRole('button', { name: finished })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('button', { name: finished })).toBeVisible()
})

test('daily limit and hidden swearing are remembered', async ({ page }) => {
  await page.goto('/#/settings')
  await page.getByLabel('Нових слів на день').selectOption('30')
  await page.getByLabel('Приховати лайку').check()
  await page.waitForTimeout(200)
  await page.reload()
  await expect(page.getByLabel('Нових слів на день')).toHaveValue('30')
  await expect(page.getByLabel('Приховати лайку')).toBeChecked()
})

test('verb tables: search, open, and follow a tense to its explanation', async ({ page }) => {
  await page.goto('/#/verbs')
  await page.getByRole('searchbox').fill('faço')
  await page.getByText('fazer', { exact: true }).click()
  await expect(page.getByRole('cell', { name: 'fazem', exact: true })).toBeVisible()
  await noSidewaysScroll(page)
  await page.getByRole('link', { name: 'Теперішній час' }).click()
  await expect(page.getByRole('heading', { name: /Теперішній час/ })).toBeVisible()
})

test('starting over asks first, then forgets everything and shows the start screen', async ({ page }) => {
  await page.goto('/#/block/1/conversation')
  await talk(page, 1)
  await page.goto('/#/settings')
  await page.getByLabel('Нових слів на день').selectOption('30')
  page.once('dialog', d => d.dismiss())
  await page.locator('[data-reset]').click()
  await page.goto('/#/')
  await expect(page.getByRole('button', { name: finished })).toBeVisible()

  await page.goto('/#/settings')
  await page.screenshot({ path: `test-results/reset-${test.info().project.name}.png`, fullPage: true })
  page.once('dialog', d => d.accept())
  await page.locator('[data-reset]').click()
  await expect(page.locator('[data-direction]')).toBeVisible()
  await page.waitForTimeout(200)
  await page.reload()
  await expect(page.locator('[data-direction]')).toBeVisible()
  await page.goto('/#/settings')
  await expect(page.getByLabel('Нових слів на день')).toHaveValue('15')
})
