import { expect, test, type Page } from '@playwright/test'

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

test('nothing is asked of Google until the button is pressed', async ({ page }) => {
  const asked: string[] = []
  page.on('request', r => { if (/google/.test(r.url())) asked.push(r.url()) })
  await page.goto('/#/settings')
  await expect(page.locator('[data-drive]')).toBeVisible()
  expect(asked).toEqual([])
})

test('the privacy page opens from both apps, in the reader\'s language', async ({ page }) => {
  for (const [root, link, title] of [['/', 'Приватність', 'Приватність'], ['/uk/', 'Privacidade', 'Privacidade']] as const) {
    await page.goto(`${root}#/settings`)
    await page.evaluate(() => navigator.serviceWorker.ready)
    await page.getByRole('link', { name: link }).click()
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeInViewport()
  }
})
