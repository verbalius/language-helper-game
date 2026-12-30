import { expect, test } from '@playwright/test'
import { enter } from './play.ts'

test('the language is switched in the settings', async ({ page }) => {
  await enter(page)
  await expect(page.getByRole('link', { name: 'Українська' })).toHaveCount(0)
  await page.getByRole('link', { name: 'Налаштування' }).click()
  await expect(page.getByRole('link', { name: 'Português' })).toHaveAttribute('aria-current', 'page')
  await page.getByRole('link', { name: 'Українська' }).click()
  await expect(page).toHaveURL(/\/uk\/#\/$/)
  await expect(page).toHaveTitle('Ucraniano para o dia a dia')
  await page.goto('/uk/#/settings')
  await page.getByRole('link', { name: 'Português' }).click()
  await expect(page).toHaveTitle('Португальська на щодень')
})
test('switching also works offline once both apps have been opened', async ({ page, context }) => {
  for (const root of ['/uk/', '/']) {
    await page.goto(root)
    await page.evaluate(() => navigator.serviceWorker.ready)
  }
  await page.goto('/#/settings')
  await page.reload()
  await context.setOffline(true)
  await page.getByRole('link', { name: 'Українська' }).click()
  await expect(page).toHaveTitle('Ucraniano para o dia a dia')
})
