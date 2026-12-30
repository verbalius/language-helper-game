import { expect, test, type Page } from '@playwright/test'
import { BLOCKS, ITEMS } from '../src/content/index.ts'
import { emptyProgress } from '../src/core/progress.ts'
import { audioName } from '../src/speech/audio.ts'
import { enter, noSidewaysScroll, solve } from './play.ts'

const shot = async (page: Page, name: string) => {
  await noSidewaysScroll(page)
  await page.screenshot({ path: `test-results/new/${test.info().project.name}-${name}.png`, fullPage: true })
}

test('first visit: language, saving, letters, level, and the right block at the end', async ({ page }) => {
  await page.goto('/')
  await shot(page, 'language')
  await page.locator('[data-native=uk]').click()
  await shot(page, 'language-to-learn')
  await page.locator('[data-course=pt]').click()
  await shot(page, 'save')
  await page.getByRole('link', { name: 'Пізніше' }).click()
  await expect(page.getByRole('heading', { name: 'Чи вмієте ви читати португальською?' })).toBeVisible()
  await shot(page, 'letters')
  await page.getByRole('button', { name: 'Так, умію' }).click()
  await shot(page, 'level')
  await page.getByRole('link', { name: 'Перевірити мій рівень' }).click()
  await shot(page, 'check')
  // Knows the words of the first two levels only.
  while (await page.locator('[data-check]').count()) {
    const item = ITEMS.get((await page.locator('[data-check]').getAttribute('data-check'))!)!
    const { level } = BLOCKS.find(b => b.words.includes(item))!
    await page.getByRole('button', { name: level < 3 ? item.meaning : 'Не знаю', exact: true }).click()
    await expect(page.locator(`[data-check="${item.id}"]`)).toHaveCount(0)
  }
  await expect(page.getByRole('heading', { name: 'Ваш рівень: 3 з 5' })).toBeVisible()
  await shot(page, 'result')
  await page.getByRole('button', { name: 'Почати з блоку 11' }).click()
  await expect(page.getByRole('button', { name: /^Блок 11,/, pressed: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Почати блок' })).toBeVisible()
  await page.waitForTimeout(200)
  await page.reload()
  await expect(page.getByRole('button', { name: /^Блок 11,/, pressed: true })).toBeVisible()
  await shot(page, 'home')
})
test('choosing Ukrainian leads into the other app without asking again', async ({ page }) => {
  await page.goto('/')
  await page.locator('[data-native=pt]').click()
  await page.locator('[data-course=uk]').click()
  await expect(page).toHaveURL(/\/uk\/#\/welcome\/save$/)
  await page.getByRole('link', { name: 'Mais tarde' }).click()
  await expect(page.getByRole('heading', { name: 'Já sabe ler as letras ucranianas?' })).toBeVisible()
  await shot(page, 'uk-letters')
})
test('Portuguese letters can be learned first', async ({ page }) => {
  await page.goto('/#/welcome/letters')
  await page.getByRole('button', { name: 'Ні, хочу вивчити літери' }).click()
  await expect(page.getByRole('heading', { name: 'Голосні' })).toBeVisible()
  await shot(page, 'pt-lesson')
  await page.locator('[data-next]').click()
  const right = (await page.locator('[data-letter]').getAttribute('data-letter'))!
  await page.locator('.opt').filter({ hasNotText: right }).first().click()
  await expect(page.locator('[data-mistake]')).toContainText('– це')
  await shot(page, 'pt-letter-mistake')
  await page.goto('/#/')
  await expect(page.getByRole('link', { name: 'Почати з літер і звуків' })).toBeVisible()
})
test('a mistake is explained: what was typed, which letters, and what kind', async ({ page }) => {
  await page.goto('/#/block/1/words')
  while (await page.locator('[data-exercise=choose]').count() === 0) await solve(page)
  const chosen = ITEMS.get((await page.locator('[data-exercise]').getAttribute('data-id'))!)!
  await page.locator('.opt').filter({ hasNotText: chosen.meaning }).first().click()
  await expect(page.locator('[data-mistake]')).toContainText('означає')
  await shot(page, 'mistake-choice')
  await page.goto('/#/block/1/grammar')
  await page.locator('[data-next]').click()
  while (await page.locator('[data-id="b01-g-2"]').count() === 0) await solve(page)
  await page.locator('input').fill('bebe')
  await page.locator('input').press('Enter')
  await expect(page.locator('[data-mistake=form]')).toContainText('а тут потрібна для tu')
  await expect(page.locator('.answer mark')).toHaveText('s')
  await shot(page, 'mistake-form')
})
test('a word is said right after the answer, and falls silent before the next exercise', async ({ page }) => {
  await page.addInitScript(() => {
    const log: string[] = []
    Object.assign(window, { log })
    for (const what of ['play', 'pause'] as const) {
      const original = HTMLMediaElement.prototype[what] as () => unknown
      Object.assign(HTMLMediaElement.prototype, { [what](this: HTMLMediaElement) { log.push(`${what} ${this.src.split('/').pop()} ${this.currentTime}`); return original.call(this) } })
    }
  })
  await page.goto('/#/block/1/words')
  while (await page.locator('[data-exercise=choose]').count() === 0) await solve(page)
  const item = ITEMS.get((await page.locator('[data-exercise]').getAttribute('data-id'))!)!
  const log = () => page.evaluate(() => (window as unknown as { log: string[] }).log)
  await page.getByRole('button', { name: item.meaning, exact: true }).click()
  expect((await log()).at(-1)).toBe(`play ${audioName(item.text)}.webm 0.25`)
  await page.locator('[data-next]').click()
  expect((await log()).at(-1)).toMatch(new RegExp(`^pause ${audioName(item.text)}`))
})
test('the page cannot be zoomed', async ({ page }) => {
  for (const root of ['/', '/uk/', '/en/']) {
    await page.goto(root)
    await expect(page.locator('meta[name=viewport]')).toHaveAttribute('content', /user-scalable=no/)
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).touchAction)).toBe('pan-x pan-y')
  }
})
test('saving in Google Drive is suggested once there is something to lose, and can be refused for good', async ({ page }) => {
  await enter(page)
  await expect(page.locator('[data-drive-hint]')).toHaveCount(0)
  await page.goto('/#/block/1/words')
  await solve(page)
  await page.goto('/#/')
  await expect(page.locator('[data-drive-hint]')).toBeVisible()
  await shot(page, 'drive-hint')
  await page.getByRole('button', { name: 'Не пропонувати' }).click()
  await page.waitForTimeout(200)
  await page.reload()
  await expect(page.locator('.panel')).toBeVisible()
  await expect(page.locator('[data-drive-hint]')).toHaveCount(0)
})

test('the start screen restores a backup, also one that belongs to the other app', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  const backup = (course: string) => ({ name: 'copy.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ course, ...emptyProgress(), welcomed: true, streak: { count: 7, lastDay: '2026-12-29' } })) })
  await page.goto('/')
  await page.locator('[data-native=uk]').click()
  const input = page.locator('input[type=file]')
  await input.setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('hello') })
  await expect(page.getByRole('alert')).toContainText('Це не копія прогресу')
  await shot(page, 'language-bad-file')

  await input.setInputFiles(backup('uk'))
  await expect(page).toHaveURL(/\/uk\/#\/$/)
  await expect(page.locator('.path, .panel').first()).toBeVisible()

  await page.goto('/')
  await input.setInputFiles(backup('pt'))
  await expect(page.locator('.path, .panel').first()).toBeVisible()
  await page.waitForTimeout(200)
  await page.reload()
  await expect(page.locator('.path, .panel').first()).toBeVisible()
  expect(errors).toEqual([])
})
test('the start screen leads to donating a voice', async ({ page }) => {
  for (const [root, native, link, title] of [['/', 'uk', 'Подарувати голос', 'Подаруйте свій голос'], ['/uk/#/welcome', 'pt', 'Doar a sua voz', 'Doe a sua voz']] as const) {
    await page.goto(root)
    await page.locator(`[data-native=${native}]`).click()
    await page.getByRole('link', { name: link }).click()
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
  }
})

test('the first question is in the browser\'s language, and can be asked again', async ({ browser }) => {
  for (const [locale, text] of [['pt-PT', 'Qual é a sua língua materna?'], ['uk-UA', 'Яка ваша рідна мова?'], ['en-GB', 'What’s your native language?'], ['de-DE', 'Яка ваша рідна мова?']] as const) {
    const page = await (await browser.newContext({ locale })).newPage()
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(text)
    await page.locator('[data-native=en]').click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('What language do you want to learn?')
    await expect(page.locator('[data-course]')).toHaveText(['Ukrainian', 'Portuguese'])
    await shot(page, `learn-${locale}`)
    await page.locator('[data-back]').click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(text)
    await page.close()
  }
})

test('a single button under the flags is in the middle', async ({ page }) => {
  await page.goto('/')
  for (const [locale, name] of [['uk', 'Відновити з резервної копії'], ['pt', 'Restaurar cópia de segurança'], ['en', 'Restore from backup']] as const) {
    await page.addInitScript(l => Object.defineProperty(navigator, 'languages', { get: () => [l], configurable: true }), locale)
    await page.reload()
    const extras = page.locator('.start-extras')
    await expect(extras).toContainText(name)
    const [box, first, last] = await Promise.all([extras.boundingBox(), extras.locator('.btn').first().boundingBox(), extras.locator('.btn').last().boundingBox()])
    expect(Math.abs(first!.x - box!.x - (box!.x + box!.width - last!.x - last!.width))).toBeLessThan(2)
    await page.screenshot({ path: `test-results/new/${test.info().project.name}-start-${locale}.png` })
  }
})
