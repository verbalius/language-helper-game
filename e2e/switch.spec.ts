import { expect, test } from '@playwright/test'
import { enter } from './play.ts'

test('the language is switched in the settings', async ({ page }) => {
  await enter(page)
  await expect(page.getByRole('link', { name: 'Англійська' })).toHaveCount(0)
  await page.getByRole('link', { name: 'Налаштування' }).click()
  await expect(page.getByRole('link', { name: 'Португальська' })).toHaveAttribute('aria-current', 'page')
  await page.getByRole('link', { name: 'Англійська' }).click()
  await expect(page).toHaveURL(/\/en\/#\/welcome\/save$/)
  await expect(page).toHaveTitle('Англійська на щодень')
  await page.goto('/en/#/settings')
  await page.getByRole('link', { name: 'Португальська' }).click()
  // The other app's progress is still there, so nothing is asked again.
  await expect(page).toHaveURL(/\d\/#\/$/)
  await expect(page.locator('.panel')).toBeVisible()
  await expect(page).toHaveTitle('Португальська на щодень')
})
test('switching also works offline once the apps have been opened', async ({ page, context }) => {
  for (const root of ['/uk/', '/en/', '/']) {
    await page.goto(root)
    await page.evaluate(() => navigator.serviceWorker.ready)
  }
  await page.goto('/#/settings')
  await page.reload()
  await context.setOffline(true)
  await page.getByRole('link', { name: 'Англійська' }).click()
  await expect(page).toHaveTitle('Англійська на щодень')
})

test('every pair of languages opens the right course in the right language', async ({ page }) => {
  for (const [native, course, title, letters] of [
    ['uk', 'pt', 'Португальська на щодень', 'Чи вмієте ви читати португальською?'],
    ['uk', 'en', 'Англійська на щодень', 'Чи вмієте ви читати англійською?'],
    ['pt', 'uk', 'Ucraniano para o dia a dia', 'Já sabe ler as letras ucranianas?'],
    ['pt', 'en', 'Inglês para o dia a dia', 'Já sabe ler em inglês?'],
    ['en', 'pt', 'Everyday Portuguese', 'Can you read Portuguese?'],
    ['en', 'uk', 'Everyday Ukrainian', 'Can you read Ukrainian letters?'],
  ] as const) {
    await page.goto('/')
    await page.locator(`[data-native=${native}]`).click()
    await expect(page.locator('[data-course]')).toHaveCount(2)
    await page.locator(`[data-course=${course}]`).click()
    await expect(page).toHaveURL(/#\/welcome\/save$/)
    await expect(page).toHaveTitle(title)
    await page.locator('a.second').click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(letters)
    await expect(page.locator('html')).toHaveAttribute('lang', { uk: 'uk', pt: 'pt-PT', en: 'en-GB' }[native])
  }
})
test('changing the native language keeps the progress', async ({ page }) => {
  await enter(page)
  await page.goto('/#/settings')
  await page.getByRole('link', { name: 'Змінити рідну мову' }).click()
  await page.locator('[data-native=en]').click()
  await page.locator('[data-course=pt]').click()
  await expect(page).toHaveTitle('Everyday Portuguese')
  await expect(page.locator('.panel')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Start the block' })).toBeVisible()
  await page.goto('/#/settings')
  await expect(page.getByRole('link', { name: 'Donate your voice to the app' })).toHaveCount(0)
})
