import { expect, test, type Page } from '@playwright/test'
import { enter, noSidewaysScroll } from './play.ts'

const userAgent = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1'
const phone = { userAgent, locale: 'uk-UA', viewport: { width: 393, height: 852 }, hasTouch: true }
const shot = (page: Page, name: string) => page.screenshot({ path: `test-results/new/${test.info().project.name}-${name}.png`, fullPage: true })
const homeScreen = () => Object.defineProperty(navigator, 'standalone', { value: true })
/** What an iPhone reads when the game is added. */
const startUrl = (page: Page) => page.evaluate(async () => {
  const href = document.querySelector<HTMLLinkElement>('link[rel=manifest]')!.href
  return ((await (await fetch(href)).json()) as { start_url: string }).start_url
})

test('on an iPhone, the progress in every course goes along to the home screen, once', async ({ browser }) => {
  const safari = await (await browser.newContext(phone)).newPage()
  await enter(safari, '/en/')
  await safari.waitForTimeout(400)
  await enter(safari, '/')
  await safari.goto('/#/settings')
  await safari.locator('a[href="#/install"]').click()
  await expect(safari.locator('[data-carries]')).toBeVisible()
  await expect(safari.locator('[data-install-steps]')).toBeVisible()
  await noSidewaysScroll(safari)
  await shot(safari, 'install-with-progress')
  const url = await startUrl(safari)
  expect(url).toMatch(/\/#\/carry\/[\w-]+$/)
  // The same is in the page's own address, in case the manifest is not used.
  expect(safari.url()).toBe(url)

  const context = await browser.newContext(phone)
  await context.addInitScript(homeScreen)
  const app = await context.newPage()
  await app.goto(url)
  await expect(app.locator('.panel')).toBeVisible()
  expect(app.url()).not.toContain('carry')
  await app.goto('/en/#/')
  await expect(app.locator('.panel')).toBeVisible()

  // Started over, the game stays empty although its address still has the old progress.
  await app.goto('/#/settings')
  app.on('dialog', d => void d.accept())
  await app.locator('[data-reset]').click()
  await expect(app.locator('[data-course]')).toHaveCount(3)
  await app.waitForTimeout(400)
  await app.goto('about:blank')
  await app.goto(url)
  await expect(app).not.toHaveURL(/carry/)
  // It first goes to the start page by itself.
  await expect(app.locator('[data-course]')).toHaveCount(3)
  await app.goto('/#/')
  await expect(app.locator('[data-course]')).toHaveCount(3)
})

test('an iPhone gets no other manifest first, as it would never read a second one', async ({ request }) => {
  for (const root of ['/', '/uk/', '/en/']) expect(await (await request.get(root)).text()).not.toMatch(/<link[^>]*manifest/)
})

test('what was learned since the page opened goes along as well', async ({ browser }) => {
  const context = await browser.newContext(phone)
  const safari = await context.newPage()
  await enter(safari, '/')
  await safari.waitForTimeout(400)
  await safari.reload()
  await expect.poll(() => startUrl(safari).catch(() => '')).toMatch(/carry/)
  const before = await startUrl(safari)
  const other = await context.newPage()
  await enter(other, '/en/')
  await other.waitForTimeout(400)
  await safari.evaluate(() => { location.hash = '#/install' })
  await expect(safari.locator('[data-carries]')).toBeVisible()
  await expect.poll(() => startUrl(safari).catch(() => before)).not.toBe(before)
  expect(await safari.locator('link[rel=manifest]').count()).toBe(1)
  expect(safari.url()).toBe(await startUrl(safari))
})

test('added without the guide, the game takes the progress along too', async ({ browser }) => {
  const safari = await (await browser.newContext(phone)).newPage()
  await enter(safari, '/uk/')
  await safari.waitForTimeout(400)
  await safari.reload()
  await expect.poll(() => startUrl(safari).catch(() => ''), { timeout: 5000 }).toMatch(/\/uk\/#\/carry\//)
  const context = await browser.newContext(phone)
  await context.addInitScript(homeScreen)
  const app = await context.newPage()
  await app.goto(await startUrl(safari))
  await expect(app).toHaveURL(/\/uk\/#\/$/)
  await expect(app.locator('.panel')).toBeVisible()
  await expect(app.locator('html')).toHaveAttribute('lang', await safari.locator('html').getAttribute('lang') ?? '')
})

test('a damaged address opens the empty game, which says how to bring the progress', async ({ browser }) => {
  const context = await browser.newContext(phone)
  await context.addInitScript(homeScreen)
  const app = await context.newPage()
  await app.goto('/#/carry/broken')
  await expect(app.locator('[data-learned-before]')).toBeVisible()
  await expect(app.locator('[data-course]')).toHaveCount(3)
  // The longest name stays inside its card.
  expect(await app.locator('[data-course]').evaluateAll(all => all.every(b => b.scrollWidth <= b.clientWidth))).toBe(true)
  await noSidewaysScroll(app)
  await shot(app, 'installed-empty')
})

test('the keyboard lies as on an iPhone', async ({ browser }) => {
  for (const [root, tall] of [['/', 'pt'], ['/uk/', 'uk'], ['/en/', 'en']] as const) for (const colorScheme of ['light', 'dark'] as const) {
    const page = await (await browser.newContext({ ...phone, colorScheme })).newPage()
    await enter(page, root)
    await page.goto(`${root}#/block/1/grammar`)
    await page.locator('[data-next]').click()
    await page.locator('[data-keyboard=app]').click()
    await page.waitForTimeout(300)
    await noSidewaysScroll(page)
    await page.screenshot({ path: `test-results/new/${test.info().project.name}-ios-${tall}-${colorScheme}.png` })
    if (root !== '/en/') continue
    const q = (await page.locator('.board').getByRole('button', { name: 'q', exact: true }).boundingBox())!
    const a = (await page.locator('.board').getByRole('button', { name: 'a', exact: true }).boundingBox())!
    const erase = (await page.locator('.board .erase').boundingBox())!
    // Measured on the real one.
    expect(q.x).toBeCloseTo(7, 0)
    expect(Math.abs(q.width - 32.5)).toBeLessThan(1)
    expect(Math.abs(q.height - 47.6)).toBeLessThan(1)
    expect(Math.abs(a.y - q.y - 59.3)).toBeLessThan(1)
    expect(Math.abs(erase.width - 43.8)).toBeLessThan(2)
  }
})
