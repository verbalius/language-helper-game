import { expect, test } from '@playwright/test'
import { execFileSync } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { writeWav } from '../recorder/wav.ts'

/** A hum that swells like syllables: 3 seconds, then a second of quiet, over and over. */
function hum(rate = 48000) {
  return writeWav(Float32Array.from({ length: rate * 4 }, (_, i) => {
    const s = i / rate
    return s < 3 ? Math.sin(s * 2 * Math.PI * 180) * (0.6 + 0.4 * Math.sin(s * 25)) * 0.3 : 0
  }), rate)
}
const MICROPHONE = join(tmpdir(), `donate-microphone-${process.pid}.wav`)
writeFileSync(MICROPHONE, hum())
test.use({ launchOptions: { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', `--use-file-for-fake-audio-capture=${MICROPHONE}`] } })
test.afterAll(() => rmSync(MICROPHONE, { force: true }))

test('a voice can be donated from the settings: check, record, listen, download, send', async ({ page }, info) => {
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  await page.goto('/#/settings')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.getByRole('link', { name: 'Подарувати свій голос застосунку' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Подаруйте свій голос' })).toBeVisible()

  await page.getByRole('button', { name: 'Перевірити мікрофон' }).click()
  await expect(page.getByText(/^Говоріть…/)).toBeVisible()
  await expect(page.getByText('А тепер послухайте себе.')).toBeVisible({ timeout: 8000 })
  await expect(page.locator('#start')).toBeEnabled({ timeout: 8000 })
  await page.screenshot({ path: `test-results/donate-1-${info.project.name}.png`, fullPage: true })

  await page.locator('#start').click()
  await expect(page.getByRole('alert')).toHaveText('Напишіть ім’я або псевдонім.')
  await page.locator('#name').fill('Мар’яна')
  await page.locator('#start').click()
  await expect(page.getByRole('alert')).toHaveText('Без згоди записувати не можна.')
  await page.locator('#agree').check()
  await page.locator('#start').click()

  await expect(page.locator('#save')).toBeDisabled()
  await page.getByRole('button', { name: /^Записати/ }).click()
  await page.waitForTimeout(4500)
  await page.getByRole('button', { name: /^Зупинити/ }).click()
  await expect(page.locator('#count')).toContainText('Записано 1 з')
  await page.getByRole('button', { name: /^Прослухати/ }).click()
  await page.screenshot({ path: `test-results/donate-2-${info.project.name}.png`, fullPage: true })
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)

  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#save').click()])
  expect(download.suggestedFilename()).toMatch(/^voice-mariana-uk-\d{12}\.zip$/)
  const list = execFileSync('unzip', ['-l', await download.path()], { encoding: 'utf8' })
  for (const name of ['wavs/mariana-uk-0001.wav', 'metadata.csv', 'info.txt']) expect(list).toContain(name)
  await expect(page.getByRole('link', { name: 'Відкрити папку на Google Drive' })).toHaveAttribute('href', /^https:\/\/drive\.google\.com\/drive\/folders\//)

  await page.reload()
  await page.locator('#agree').check()
  await page.locator('#start').click()
  await expect(page.locator('#count')).toContainText('Записано 1 з')
  expect(errors).toEqual([])
})

test('the Ukrainian app opens the page in Portuguese and leads back', async ({ page }, info) => {
  await page.goto('/uk/#/settings')
  await page.getByRole('link', { name: 'Doar a sua voz à aplicação' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Doe a sua voz' })).toBeVisible()
  await expect(page.locator('#lang')).toHaveValue('pt')
  await page.screenshot({ path: `test-results/donate-pt-${info.project.name}.png`, fullPage: true })
  await page.getByRole('link', { name: 'Privacidade' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Privacidade' })).toBeInViewport()
  await page.goBack()
  await page.getByRole('link', { name: 'Voltar à aplicação' }).click()
  await expect(page).toHaveURL(/\/uk\//)
})

test('the page opens in the visitor\'s language and changes it with one press', async ({ browser }) => {
  for (const [locale, title] of [['pt-PT', 'Doe a sua voz'], ['uk-UA', 'Подаруйте свій голос']] as const) {
    const page = await (await browser.newContext({ locale })).newPage()
    await page.goto('/donate-voice.html')
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
    await page.close()
  }
  const page = await (await browser.newContext({ locale: 'uk-UA' })).newPage()
  await page.goto('/donate-voice.html#uk')
  await page.getByRole('button', { name: 'Falo português' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Doe a sua voz' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Voltar à aplicação' })).toHaveAttribute('href', 'uk/')
  await page.reload()
  await page.locator('#name').fill('Ana')
  await page.locator('#agree').check()
  await page.locator('#start').click()
  await expect(page.getByText('Toque em «Gravar», leia a frase em voz alta e toque em «Parar».')).toBeVisible()
  await page.screenshot({ path: 'test-results/donate-pt-studio.png', fullPage: true })
})
