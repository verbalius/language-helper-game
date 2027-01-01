import { expect, test } from '@playwright/test'
import { execFileSync } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { writeWav } from '../recorder/wav.ts'

/** A hum that swells like syllables: 3 seconds, then a second of a quiet room, over and over. */
function hum(rate = 48000) {
  return writeWav(Float32Array.from({ length: rate * 4 }, (_, i) => {
    const s = i / rate
    return (s < 3 ? Math.sin(s * 2 * Math.PI * 180) * (0.6 + 0.4 * Math.sin(s * 25)) * 0.3 : 0) + (Math.random() - 0.5) * 0.001
  }), rate)
}
const MICROPHONE = join(tmpdir(), `donate-microphone-${process.pid}.wav`)
// Before every group of tests: the group before it on the same worker has deleted the file.
test.beforeAll(() => writeFileSync(MICROPHONE, hum()))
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
  await expect(page.locator('#verdict')).toHaveText('Зачекайте…')
  await expect(page.locator('#verdict')).toContainText('Читайте вголос.')
  // About 6 seconds are kept: whatever the moment, one end falls into the hum.
  await page.waitForTimeout(5700)
  await page.getByRole('button', { name: /^Зупинити/ }).click()
  await expect(page.locator('#count')).toContainText('Записано 1 з 30,')
  await page.getByRole('button', { name: /^Прослухати/ }).click()
  // The hum was cut off, so it doesn't count yet.
  await expect(page.locator('#points')).toHaveText('Оцінка голосу: 0 зі 100.')
  await page.locator('#skip').click()
  await page.getByRole('button', { name: 'Перезаписати невдалі (1)' }).click()
  await expect(page.locator('#play')).toBeEnabled()
  await page.screenshot({ path: `test-results/donate-2-${info.project.name}.png`, fullPage: true })
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)

  // Deleting only deletes: the next recording waits for the main button.
  await page.getByRole('button', { name: /^Стерти(?! всі)/ }).click()
  await expect(page.locator('#count')).toContainText('Записано 0 з 30,')
  await page.waitForTimeout(800)
  await expect(page.locator('#erase')).toBeDisabled()
  await page.getByRole('button', { name: /^Записати/ }).click()
  await page.waitForTimeout(7000)
  // The page listens a little longer than the press, and a second press changes nothing.
  const extra = await page.evaluate<number>('(async () => { const take = chunks, before = take.length; await Promise.all([stop(), stop()]); return (take.length - before) * 128 / audio.sampleRate })()')
  expect(extra).toBeGreaterThan(0.15)
  expect(extra).toBeLessThan(0.6)
  await expect(page.locator('#count')).toContainText('Записано 1 з 30,')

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

test('the score grows with clean speech and says how much is missing', async ({ page }) => {
  await page.goto('/donate-voice.html#pt')
  type Clip = { pcm: { length: number }; rate: number; problem?: string }
  const score = (count: number, seconds: number, faulty = 0) => page.evaluate(([n, s, bad]) => {
    const clip = (problem?: string): Clip => ({ pcm: { length: (s! + 0.7) * 1000 }, rate: 1000, problem })
    return (window as unknown as { score: (c: Clip[]) => object }).score([...Array.from({ length: n! }, () => clip()), ...Array.from({ length: bad! }, () => clip('noisy'))])
  }, [count, seconds, faulty])
  expect(await score(0, 3)).toEqual({ level: 0, points: 0, more: 6, faulty: 0 })
  expect(await score(4, 3)).toEqual({ level: 0, points: 32, more: 2, faulty: 0 })
  expect(await score(5, 3, 2)).toEqual({ level: 1, points: 40, more: 7, faulty: 2 })
  expect(await score(19, 3)).toMatchObject({ level: 2, more: 1 })
  expect(await score(20, 3)).toEqual({ level: 3, points: 100, more: 0, faulty: 0 })
})

test('takes that would spoil the voice are named, wireless earbuds among them', async ({ page }) => {
  await page.goto('/donate-voice.html#pt')
  const judged = await page.evaluate(() => {
    const rate = 48000
    const take = ({ loud = 0.3, room = 0.0005, before = 0.5, after = 0.7, pause = 0 }) => Float32Array.from({ length: (before + 3 + pause + after) * rate }, (_, i) => {
      const s = i / rate - before, speaks = s > 0 && s < 3 + pause && !(s > 1.5 && s < 1.5 + pause)
      return Math.max(-1, Math.min(1, (Math.random() - 0.5) * 2 * room + (speaks ? Math.sin(s * 2400) * loud * (0.6 + 0.4 * Math.sin(s * 12)) : 0)))
    })
    const judge = (window as unknown as { judge: (raw: Float32Array, rate: number, text: string) => { problem?: string } }).judge
    const of = (o: Parameters<typeof take>[0]) => judge(take(o), rate, 'Uma frase de teste para gravar.').problem ?? 'good'
    return [of({}), of({ room: 0 }), of({ loud: 1.4 }), of({ loud: 0.008, room: 0.0001 }), of({ room: 0.02, loud: 0.2 }), of({ before: 0 }), of({ after: 0 }), of({ pause: 1.6 }), of({ loud: 0 })]
  })
  expect(judged).toEqual(['good', 'narrow', 'loud', 'quiet', 'noisy', 'cut', 'cut', 'long', 'silent'])
})

test('the sound of the button goes from the start, and speech lost there or at the end is noticed', async ({ page }) => {
  await page.goto('/donate-voice.html#pt')
  const results = await page.evaluate(() => {
    const rate = 48000
    const judge = (window as unknown as { judge: (raw: Float32Array, rate: number, text: string, lead?: number) => { samples: Float32Array; problem?: string } }).judge
    return ([[1, 1], [1, 0.2], [0.1, 1], [1, 0]] as const).map(([before, after]) => {
      const raw = Float32Array.from({ length: (before + 3 + after) * rate }, (_, i) => {
        const at = i / rate, s = at - before
        return (Math.random() - 0.5) * 0.001 + (at > 0.05 && at < 0.15 ? Math.sin(at * 9000) * 0.6 : 0) + (s > 0 && s < 3 ? Math.sin(s * 2400) * 0.3 * (0.6 + 0.4 * Math.sin(s * 12)) : 0)
      })
      const { samples, problem } = judge(raw, rate, 'Uma frase de teste para gravar.', 0.2)
      return [problem ?? 'good', samples.some(x => Math.abs(x) > 0.4), Math.round(samples.length / rate * 10) / 10]
    })
  })
  // The second one keeps all of its short ending.
  expect(results).toEqual([['good', false, 3.7], ['good', false, 3.5], ['cut', false, 3.3], ['cut', false, 3.3]])
})

test('when everything is recorded, the bar turns green with a tick and the space bar leads to saving the file', async ({ page }, info) => {
  await page.goto('/donate-voice.html#uk')
  await page.locator('#name').fill('Ivan')
  await page.locator('#agree').check()
  await page.locator('#start').click()
  await expect(page.locator('#count')).toContainText('Записано 0 з 30,')
  await expect(page.locator('#tick')).toBeHidden()
  // All but the last sentence have a recording.
  await page.evaluate('for (const s of list.slice(0, -1)) clips.set(s, { pcm: new Int16Array(48000 * 3).fill(900), rate: 48000 }); at = 0; show()')
  await expect(page.locator('#count')).toContainText('Записано 29 з 30,')
  await page.keyboard.press('Space')
  expect(await page.evaluate('at')).toBe(1)
  await page.evaluate('move(list.length - 2)')
  await page.keyboard.press('Space')
  await page.keyboard.press('Space')
  await page.waitForTimeout(7500)
  await page.keyboard.press('Space')
  await expect(page.locator('#count')).toContainText('Записано 30 з 30,')
  await expect(page.locator('#tick')).toBeVisible()
  await expect(page.locator('.done')).toHaveClass(/all/)
  await page.screenshot({ path: `test-results/new/${info.project.name}-donate-all.png`, fullPage: true })
  await expect(page.locator('#go')).toContainText('Готово, до збереження файлу')
  await page.keyboard.press('Space')
  await expect(page.locator('#save')).toBeFocused()
  await expect(page.locator('#save')).toBeInViewport()
  const [download] = await Promise.all([page.waitForEvent('download'), page.keyboard.press('Space')])
  expect(download.suggestedFilename()).toMatch(/^voice-ivan-uk/)
})
