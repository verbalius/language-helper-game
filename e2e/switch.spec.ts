import { expect, test } from '@playwright/test'

test('the flags switch between the two apps and back', async ({ page }, info) => {
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Português' })).toHaveAttribute('aria-current', 'page')
  await page.screenshot({ path: `test-results/switch-pt-${info.project.name}.png` })
  await page.getByRole('link', { name: 'Українська' }).click()
  await expect(page).toHaveURL(/\/uk\/$/)
  await expect(page).toHaveTitle('Ucraniano para o dia a dia')
  await expect(page.getByRole('link', { name: 'Українська' })).toHaveAttribute('aria-current', 'page')
  await page.screenshot({ path: `test-results/switch-uk-${info.project.name}.png` })
  await page.getByRole('link', { name: 'Português' }).click()
  await expect(page).toHaveTitle('Португальська на щодень')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})
test('switching also works offline once both apps have been opened', async ({ page, context }) => {
  for (const root of ['/uk/', '/']) {
    await page.goto(root)
    await page.evaluate(() => navigator.serviceWorker.ready)
  }
  await page.reload()
  await context.setOffline(true)
  await page.getByRole('link', { name: 'Українська' }).click()
  await expect(page).toHaveTitle('Ucraniano para o dia a dia')
  await expect(page.getByRole('link', { name: 'Português' })).toBeVisible()
})
