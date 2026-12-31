import { expect, test, type Page } from '@playwright/test'
import { BLOCKS, CALLS } from '../src/content/index.ts'
import { chooseKeyboard, noSidewaysScroll } from './play.ts'

const KEY = 'made-up-key'
const line = (n: number, over = false) => ({ say: `Frase ${n}, está bem?`, meaning: `Речення ${n}`, over })
const claude = (value: unknown) => ({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(value) }] })
const openai = (value: unknown) => ({ status: 'completed', output: [{ type: 'message', content: [{ type: 'output_text', text: JSON.stringify(value) }] }] })
const gemini = (value: unknown) => ({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: JSON.stringify(value) }] } }] })

/** Stands in for a service: gives the answers in turn and keeps what it was asked. */
async function imitate(page: Page, host: string, answers: { status?: number; json: unknown }[]) {
  const asked: { url: string; headers: Record<string, string>; body: string }[] = []
  await page.route(`https://${host}/**`, async route => {
    const r = route.request()
    if (r.method() === 'GET') return route.fulfill({ status: r.headers()['x-api-key'] === 'wrong' ? 401 : 200, json: {} })
    asked.push({ url: r.url(), headers: r.headers(), body: r.postData() ?? '' })
    await route.fulfill(answers[asked.length - 1] ?? { status: 500, json: {} })
  })
  return asked
}
async function addKey(page: Page, service: string, key = KEY) {
  await page.goto('/#/ai')
  await page.getByRole('radio', { name: service }).check()
  await page.getByLabel('Ключ API').fill(key)
  await page.getByRole('button', { name: 'Перевірити й зберегти' }).click()
}
const say = async (page: Page, text: string) => {
  await page.locator('input.field').fill(text)
  await page.getByRole('button', { name: 'Надіслати' }).click()
}

test('a key: refused, saved, kept out of backups, deleted', async ({ page }) => {
  await imitate(page, 'api.anthropic.com', [])
  await page.goto('/#/settings')
  await page.getByRole('link', { name: 'Розмова зі ШІ' }).click()
  await noSidewaysScroll(page)
  await addKey(page, 'Claude', 'wrong')
  await expect(page.getByRole('alert')).toContainText('не прийняв ключ')
  expect(await page.evaluate(() => localStorage.getItem('ai-practice'))).toBeNull()
  await addKey(page, 'Claude')
  await expect(page.getByRole('status')).toContainText('Ключ працює')
  await expect(page.locator('body')).not.toContainText(KEY)

  await page.goto('/#/settings')
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Зберегти копію' }).click()
  const file = await (await download).path()
  expect((await import('node:fs')).readFileSync(file, 'utf8')).not.toContain(KEY)

  await page.goto('/#/ai')
  await page.reload()
  await expect(page.getByLabel('Ключ API')).toHaveValue('')
  await page.getByRole('button', { name: 'Видалити ключ' }).click()
  await expect(page.getByRole('status')).toContainText('видалено')
  expect(await page.evaluate(() => localStorage.getItem('ai-practice'))).toBeNull()
})

test('a whole talk in a call, with the mistakes explained', async ({ page }) => {
  const feedback = { overall: 'Вас зрозуміли б.', fixes: [{ said: 'eu ter fome', better: 'tenho fome', why: 'Дієслово треба відмінити.' }, { said: 'nunca escrito', better: 'x', why: 'вигадка' }] }
  const asked = await imitate(page, 'api.anthropic.com', [line(1), line(2), line(3, true), feedback].map(v => ({ json: claude(v) })))
  await page.goto(`/#/calls/${CALLS[0]!.id}`)
  await page.getByRole('link', { name: 'Вільна розмова зі ШІ' }).click()
  await page.getByRole('link', { name: 'Додати ключ' }).click()
  await addKey(page, 'Claude')
  await expect(page.getByRole('status')).toContainText('Ключ працює')
  await page.goto(`/#/calls/${CALLS[0]!.id}/ai`)
  expect(asked).toHaveLength(0)
  await page.getByRole('button', { name: 'Почати розмову' }).click()
  await expect(page.getByText('Frase 1, está bem?')).toBeVisible()
  await expect(page.getByText('Речення 1')).toHaveCount(0)
  await page.getByRole('button', { name: 'Перекласти' }).click()
  await expect(page.getByText('Речення 1')).toBeVisible()
  await noSidewaysScroll(page)
  // The game's own keys can write a question.
  await chooseKeyboard(page)
  for (const k of ['s', 'i', 'm', ',', '?']) await page.locator('.board').getByRole('button', { name: k, exact: true }).click()
  await expect(page.locator('input.field')).toHaveValue('sim,?')
  await say(page, 'eu ter fome')
  await expect(page.getByText('Frase 2, está bem?')).toBeVisible()
  await say(page, 'adeus')
  await expect(page.getByText('Frase 3, está bem?')).toBeVisible()
  await expect(page.locator('input.field')).toHaveCount(0)
  await page.getByRole('button', { name: 'Завершити й розібрати помилки' }).click()
  await expect(page.getByText('Вас зрозуміли б.')).toBeVisible()
  await expect(page.locator('[data-fix]')).toHaveCount(1)
  await expect(page.locator('[data-fix]')).toContainText('tenho fome')
  await noSidewaysScroll(page)
  expect(asked).toHaveLength(4)
  for (const a of asked) {
    expect(a.headers['x-api-key']).toBe(KEY)
    expect(a.url + a.body).not.toContain(KEY)
  }
  expect(JSON.parse(asked[2]!.body).messages.map((m: { role: string }) => m.role)).toEqual(['user', 'assistant', 'user', 'assistant', 'user'])
})

test('trouble in the middle does not lose the talk', async ({ page }) => {
  await imitate(page, 'api.openai.com', [{ json: openai(line(1)) }, { status: 429, json: { error: { code: 'credit_balance_exhausted' } } }, { json: openai(line(2)) }])
  await addKey(page, 'OpenAI')
  await expect(page.getByRole('status')).toContainText('Ключ працює')
  await page.goto(`/#/block/${BLOCKS[0]!.id}`)
  await page.getByRole('link', { name: 'Вільна розмова зі ШІ' }).click()
  await page.getByRole('button', { name: 'Почати розмову' }).click()
  await say(page, 'bom dia')
  await expect(page.getByRole('alert')).toContainText('немає коштів')
  await expect(page.getByText('bom dia')).toBeVisible()
  await page.getByRole('button', { name: 'Спробувати ще раз' }).click()
  await expect(page.getByText('Frase 2, está bem?')).toBeVisible()
  await expect(page.getByText('bom dia')).toHaveCount(1)
})

test('a talk ends after 15 replies', async ({ page }) => {
  const asked = await imitate(page, 'generativelanguage.googleapis.com', Array.from({ length: 16 }, (_, i) => ({ json: gemini(line(i + 1)) })))
  await addKey(page, 'Gemini')
  await expect(page.getByText('безкоштовний режим')).toBeVisible()
  await expect(page.getByRole('status')).toContainText('Ключ працює')
  await page.goto(`/#/calls/${CALLS[1]!.id}/ai`)
  await page.getByRole('button', { name: 'Почати розмову' }).click()
  for (let i = 1; i <= 15; i++) {
    await expect(page.getByText(`Frase ${i}, está bem?`)).toBeVisible()
    await say(page, 'sim')
  }
  await expect(page.getByText('остання репліка')).toBeVisible()
  await expect(page.locator('input.field')).toHaveCount(0)
  expect(asked).toHaveLength(16)
  expect(asked[0]!.headers['x-goog-api-key']).toBe(KEY)
})
