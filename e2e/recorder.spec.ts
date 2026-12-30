import { expect, test } from '@playwright/test'
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'
import { inspect } from '../recorder/clip.ts'
import { readWav } from '../recorder/wav.ts'
import { GAME_AUDIO_DIR, RECORDINGS_DIR } from '../playwright.config.ts'

// Chrome's pretend microphone beeps about once a second.
test.use({
  baseURL: 'http://localhost:4190',
  launchOptions: { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] },
})
test.beforeEach(({}, info) => test.skip(info.project.name === 'phone', 'the recorder is a desktop tool'))

test('records, listens back, saves, and carries on after a reload', async ({ page }) => {
  mkdirSync(GAME_AUDIO_DIR, { recursive: true })
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  await page.goto('/')
  await expect(page.getByText(/^0 of \d+ recorded$/)).toBeVisible()
  await page.getByRole('button', { name: 'Turn on the microphone' }).click()
  await expect(page.getByText(/^Room: /)).toBeVisible()
  const first = await page.locator('.big').innerText()

  // By keyboard, thrown away.
  await page.keyboard.press('Space')
  await expect(page.getByText('Recording. Speak now.')).toBeVisible()
  await page.waitForTimeout(500)
  await page.keyboard.press('Space')
  await page.getByRole('button', { name: 'Discard' }).click()
  await expect(page.locator('.big')).toHaveText(first)
  expect(existsSync(RECORDINGS_DIR)).toBe(false)

  // By mouse, then the keyboard straight after it.
  await page.getByRole('button', { name: /^Record/ }).click()
  await expect(page.getByText('Recording. Speak now.')).toBeVisible()
  await page.waitForTimeout(2500)
  await page.keyboard.press('Space')
  await page.getByRole('button', { name: /^Listen/ }).click()
  await page.keyboard.press('Enter')
  await expect(page.getByText(/^1 of \d+ recorded$/)).toBeVisible()
  await expect(page.locator('.big')).not.toHaveText(first)

  const [wav, ...others] = readdirSync(RECORDINGS_DIR).filter(f => f.endsWith('.wav'))
  expect(others).toEqual([])
  const { samples, rate } = readWav(readFileSync(`${RECORDINGS_DIR}/${wav}`))
  expect(samples.length / rate).toBeGreaterThan(2)
  expect(samples.length / rate).toBeLessThan(3.5)
  expect(inspect(samples, rate).problems).not.toContain('empty')
  expect(readFileSync(`${RECORDINGS_DIR}/metadata.csv`, 'utf8')).toBe(`${wav}|${first}\n`)
  expect(existsSync(`${GAME_AUDIO_DIR}/${wav!.replace('.wav', '.webm')}`)).toBe(true)

  await page.reload()
  await expect(page.getByText(/^1 of \d+ recorded$/)).toBeVisible()
  await expect(page.locator('.big')).not.toHaveText(first)
  await page.getByRole('button', { name: 'Turn on the microphone' }).click()
  await page.getByRole('button', { name: /^Back/ }).click()
  await expect(page.locator('.big')).toHaveText(first)
  await expect(page.getByText(/, recorded$/)).toBeVisible()
  const clip = page.waitForResponse(/\/api\/clips\//)
  await page.getByRole('button', { name: 'Hear the game’s version' }).click()
  expect((await clip).status()).toBe(200)
  expect(errors).toEqual([])
})

test('keeps the take when saving fails', async ({ page }) => {
  await page.route('**/api/takes/*', r => r.fulfill({ status: 500, json: { error: 'disk full' } }))
  await page.goto('/')
  await page.getByRole('button', { name: 'Turn on the microphone' }).click()
  await page.getByRole('button', { name: /^Record/ }).click()
  await expect(page.getByText('Recording. Speak now.')).toBeVisible()
  await page.waitForTimeout(1500)
  await page.getByRole('button', { name: /^Stop/ }).click()
  await page.getByRole('button', { name: /^Save/ }).click()
  await expect(page.getByRole('alert')).toContainText('disk full')
  await expect(page.getByRole('button', { name: /^Save/ })).toBeEnabled()
})
