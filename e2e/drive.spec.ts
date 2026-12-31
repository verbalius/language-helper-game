import { expect, test, type Page } from '@playwright/test'
import { emptyProgress } from '../src/core/progress.ts'
import { solve } from './play.ts'

/** Stands in for Google: a sign-in that always agrees and a Drive with one hidden folder. */
async function fakeGoogle(page: Page, files: Map<string, string>) {
  await page.route('https://accounts.google.com/**', r => r.fulfill({
    contentType: 'text/javascript',
    body: 'window.google={accounts:{oauth2:{initTokenClient:o=>({requestAccessToken:()=>o.callback({access_token:"t",expires_in:3600})})}}}',
  }))
  await page.route('https://www.googleapis.com/**', async r => {
    const request = r.request()
    const url = new URL(request.url())
    const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
    if (request.method() === 'OPTIONS') return r.fulfill({ status: 204, headers })
    const body = request.postData() ?? ''
    if (request.method() === 'POST') {
      const [, meta, content] = body.split(/\r\n--progress-file\r\n|--progress-file\r\n/).map(p => p.split('\r\n\r\n')[1])
      files.set(JSON.parse(meta!).name, content!.split('\r\n--')[0]!)
    }
    if (request.method() === 'PATCH') files.set(url.pathname.split('/').pop()!, body)
    if (url.searchParams.get('alt') === 'media') return r.fulfill({ headers, body: files.get(url.pathname.split('/').pop()!)! })
    const name = /name = '(.+)'/.exec(url.searchParams.get('q') ?? '')?.[1]
    return r.fulfill({ headers, json: { id: name, files: name && files.has(name) ? [{ id: name }] : [] } })
  })
}

test('progress made on one device appears on another through Drive', async ({ browser }) => {
  const files = new Map<string, string>()
  const device = async () => {
    const page = await (await browser.newContext()).newPage()
    await fakeGoogle(page, files)
    return page
  }
  const first = await device()
  await first.goto('/uk/#/alphabet/1')
  await first.locator('[data-next]').click()
  while (await first.locator('[data-letter]').count()) {
    await first.locator('.opt').getByText((await first.locator('[data-letter]').getAttribute('data-letter'))!, { exact: true }).click()
    await first.locator('[data-next]').click()
  }
  await first.goto('/uk/#/settings')
  await first.locator('[data-drive]').click()
  await expect(first.getByText('Progresso guardado no Google Drive')).toBeVisible()
  expect([...files.keys()]).toEqual(['learn-uk.json'])

  const second = await device()
  await second.goto('/uk/#/settings')
  await second.locator('[data-drive]').click()
  await expect(second.getByText('Progresso guardado no Google Drive')).toBeVisible()
  await second.goto('/uk/#/')
  await expect(second.getByRole('link', { name: 'Continuar o alfabeto: lição 2 de 5' })).toBeVisible()
})

test('the first press opens the window at once, before the browser can take it for an unwanted one', async ({ page }) => {
  await fakeGoogle(page, new Map())
  for (const path of ['settings', 'welcome/save']) {
    await page.goto(`/#/${path}`)
    await page.evaluate(() => localStorage.removeItem('drive-sign-in'))
    await page.reload()
    await page.waitForFunction(() => 'google' in window)
    const opened = await page.evaluate(async () => {
      let during = false
      const { oauth2 } = (window as unknown as { google: { accounts: { oauth2: { initTokenClient: (o: unknown) => unknown } } } }).google.accounts
      const init = oauth2.initTokenClient
      oauth2.initTokenClient = o => { during = true; return init(o) }
      document.querySelector<HTMLButtonElement>('[data-drive]')!.click()
      return during
    })
    expect(opened).toBe(true)
  }
})

test('nothing is asked of Google while learning without Drive', async ({ page }) => {
  const asked: string[] = []
  page.on('request', r => { if (/google/.test(r.url())) asked.push(r.url()) })
  await page.goto('/#/block/1/words')
  await solve(page)
  await page.goto('/#/')
  await expect(page.locator('[data-drive-hint]')).toBeVisible()
  await page.waitForTimeout(300)
  expect(asked).toEqual([])
  await page.locator('[data-drive-hint] a').click()
  await expect(page.locator('[data-drive]')).toBeVisible()
  await page.getByRole('link', { name: 'Пізніше' }).click()
  await expect(page.locator('.panel')).toBeVisible()
})

test('the privacy page opens from both apps, in the reader\'s language', async ({ page }) => {
  for (const [root, link, title] of [['/', 'Приватність', 'Приватність'], ['/uk/', 'Privacidade', 'Privacidade']] as const) {
    await page.goto(`${root}#/settings`)
    await page.evaluate(() => navigator.serviceWorker.ready)
    await page.getByRole('link', { name: link }).click()
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeInViewport()
  }
})

test('a returning learner gets everything back on the first visit, and is reminded to sign in the next time', async ({ browser }) => {
  const files = new Map<string, string>()
  const device = async () => {
    const page = await (await browser.newContext()).newPage()
    await fakeGoogle(page, files)
    return page
  }
  const first = await device()
  await first.goto('/#/block/1/words')
  await solve(first)
  await first.goto('/#/settings')
  await first.locator('[data-drive]').click()
  await expect(first.getByText('Прогрес збережено в Google Drive')).toBeVisible()

  const second = await device()
  await second.goto('/')
  await second.locator('[data-course=pt]').click()
  await second.locator('[data-native=uk]').click()
  await second.locator('[data-drive]').click()
  await expect(second.getByText('Ваш прогрес повернувся.')).toBeVisible()
  await second.getByRole('link', { name: 'Далі' }).click()
  await expect(second.getByText(/Вивчено 1 слово/)).toBeVisible()
  await second.waitForTimeout(300)
  await second.reload()
  await expect(second.locator('.panel')).toBeVisible()
  await expect(second.locator('[data-drive-hint]')).toHaveCount(0)
  // An hour later.
  await second.evaluate(() => { const k = 'drive-sign-in'; localStorage.setItem(k, JSON.stringify({ ...JSON.parse(localStorage.getItem(k)!), until: Date.now() - 1 })) })
  await second.reload()
  await expect(second.getByText('Вхід у Google завершився')).toBeVisible()
})

test('starting over is not undone by the copy in Drive, which stays there', async ({ page }) => {
  const files = new Map<string, string>()
  await fakeGoogle(page, files)
  await page.goto('/#/block/1/words')
  await solve(page)
  await page.goto('/#/settings')
  await page.locator('[data-drive]').click()
  await expect(page.getByText('Прогрес збережено в Google Drive')).toBeVisible()
  const copy = files.get('learn-pt.json')
  await page.clock.install()
  page.once('dialog', d => d.accept())
  await page.locator('[data-reset]').click()
  await expect(page.locator('[data-course=pt]')).toBeVisible()
  await page.clock.runFor(40_000)
  await expect(page.locator('[data-course=pt]')).toBeVisible()
  expect(files.get('learn-pt.json')).toBe(copy)
})

test('the start screen brings every course back from Drive and opens the one learned last', async ({ browser }) => {
  const files = new Map<string, string>()
  const saved = (course: string, native: string, lastDay: string) => JSON.stringify({ course, native, ...emptyProgress(), welcomed: true, streak: { count: 4, lastDay }, alphabet: 2 })
  const page = await (await browser.newContext({ locale: 'uk-UA' })).newPage()
  const asked: string[] = []
  page.on('request', r => { if (/google/.test(r.url())) asked.push(r.url()) })
  await fakeGoogle(page, files)
  await page.goto('/')
  await expect(page.locator('[data-from-drive]')).toBeVisible()
  expect(asked).toEqual([])
  await page.locator('[data-from-drive]').click()
  await page.locator('[data-drive-restore]').click()
  await expect(page.getByRole('alert')).toContainText('немає збереженого прогресу')
  await page.screenshot({ path: `test-results/new/${test.info().project.name}-from-drive.png` })
  files.set('learn-pt.json', saved('pt', 'uk', '2026-12-20'))
  files.set('learn-en.json', saved('en', 'pt', '2026-12-29'))
  await page.locator('[data-drive-restore]').click()
  await expect(page).toHaveURL(/\/en\/#\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-PT')
  await expect(page.locator('.panel')).toBeVisible()
  await page.goto('/?native=uk#/')
  await expect(page.locator('.panel')).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'uk')
})

test('after restoring, the progress stays and every lesson is saved to Drive by itself', async ({ browser }) => {
  const files = new Map<string, string>()
  const lastDay = '2026-12-29'
  files.set('learn-en.json', JSON.stringify({ course: 'en', native: 'uk', ...emptyProgress(), welcomed: true, lettersKnown: true, settings: { newPerDay: 50, hideVulgar: true, drive: 'on' }, streak: { count: 4, lastDay }, blocks: { 1: { stepsDone: ['words'] } } }))
  const page = await (await browser.newContext({ locale: 'uk-UA' })).newPage()
  await fakeGoogle(page, files)
  await page.goto('/')
  await page.locator('[data-from-drive]').click()
  await page.locator('[data-drive-restore]').click()
  await expect(page).toHaveURL(/\/en\/#\/$/)
  await expect(page.locator('.panel')).toBeVisible()
  await expect(page.locator('[data-drive-hint]')).toHaveCount(0)
  await page.goto('/en/#/block/1/grammar')
  await page.locator('[data-next]').click()
  while (await page.locator('[data-exercise]').count()) await solve(page)
  // Well before the pause after which it would be saved anyway.
  await expect.poll(() => (JSON.parse(files.get('learn-en.json')!) as { blocks: Record<number, { stepsDone: string[] }> }).blocks[1]!.stepsDone, { timeout: 4000 }).toEqual(['words', 'grammar'])
  await page.reload()
  await page.goto('/en/#/settings')
  await expect(page.locator('select').first()).toHaveValue('50')
  await expect(page.locator('input[type=checkbox]').first()).toBeChecked()
  expect((JSON.parse(files.get('learn-en.json')!) as { settings: object }).settings).toMatchObject({ newPerDay: 50, hideVulgar: true, drive: 'on' })
})
