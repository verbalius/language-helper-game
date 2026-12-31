import { expect, test } from '@playwright/test'
import { enter } from './play.ts'

/** One title for every course, since anybody may open any of them. */
const TITLE = 'Language Helper: Português, Українська, English'

test('the language is switched in the settings', async ({ page }) => {
  await enter(page)
  await expect(page.getByRole('link', { name: 'Англійська' })).toHaveCount(0)
  await page.getByRole('link', { name: 'Налаштування' }).click()
  await expect(page.getByRole('link', { name: 'Португальська' })).toHaveAttribute('aria-current', 'page')
  await page.getByRole('link', { name: 'Англійська' }).click()
  await expect(page).toHaveURL(/\/en\/#\/welcome\/save$/)
  await expect(page).toHaveTitle(TITLE)
  await page.goto('/en/#/settings')
  await page.getByRole('link', { name: 'Португальська' }).click()
  // The other app's progress is still there, so nothing is asked again.
  await expect(page).toHaveURL(/\d\/#\/$/)
  await expect(page.locator('.panel')).toBeVisible()
  await expect(page).toHaveTitle(TITLE)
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
  await expect(page.locator('meta[name=theme-color]')).toHaveAttribute('content', '#9b2335')
  await expect(page.locator('.panel, h1').first()).toBeVisible()
})

test('every pair of languages opens the right course in the right language', async ({ page }) => {
  for (const [native, course, letters] of [
    ['uk', 'pt', 'Чи вмієте ви читати португальською?'],
    ['uk', 'en', 'Чи вмієте ви читати англійською?'],
    ['pt', 'uk', 'Já sabe ler as letras ucranianas?'],
    ['pt', 'en', 'Já sabe ler em inglês?'],
    ['en', 'pt', 'Can you read Portuguese?'],
    ['en', 'uk', 'Can you read Ukrainian letters?'],
  ] as const) {
    await page.goto('/')
    await page.locator(`[data-course=${course}]`).click()
    await expect(page.locator('[data-native]')).toHaveCount(2)
    await page.locator(`[data-native=${native}]`).click()
    await expect(page).toHaveURL(/#\/welcome\/save$/)
    await expect(page).toHaveTitle(TITLE)
    await page.locator('a.second').click()
    // Explained once, whichever course comes first.
    if (course === 'pt' && native === 'uk') await page.locator('[data-skip-intro]').click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(letters)
    await expect(page.locator('html')).toHaveAttribute('lang', { uk: 'uk', pt: 'pt-PT', en: 'en-GB' }[native])
  }
})
test('changing the native language keeps the progress', async ({ page }) => {
  await enter(page)
  await page.goto('/#/settings')
  await page.getByRole('link', { name: 'Змінити рідну мову' }).click()
  await expect(page.locator('[data-course]')).toHaveCount(0)
  await page.locator('[data-native=en]').click()
  await expect(page).toHaveTitle(TITLE)
  await expect(page.locator('.panel')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Start the block' })).toBeVisible()
  await page.goto('/#/settings')
  await expect(page.getByRole('link', { name: 'Donate your voice to the app' })).toHaveCount(0)
})
