import { expect, test, type Page } from '@playwright/test'
import { enter, noSidewaysScroll } from './play.ts'

const OLD = 'https://language-helper-clp.pages.dev/'
const NEW = 'https://learn2speak.levops.link/'
test.use({ serviceWorkers: 'block' })
// Recordings may still be loading when a test ends.
test.afterEach(({ context }) => context.unrouteAll({ behavior: 'ignoreErrors' }))

/** Both addresses show the site under test. */
async function serve(page: Page, baseURL: string, newWorks = true) {
  const state = { newWorks }
  for (const home of [OLD, NEW])
    await page.context().route(`${home}**`, async route => {
      if (home === NEW && !state.newWorks) return route.abort()
      const url = new URL(route.request().url())
      await route.fulfill({ response: await route.fetch({ url: new URL(url.pathname + url.search, baseURL).href }) })
    })
  return state
}
/** Cards kept in the browser for a course. */
const stored = (page: Page, database: string) => page.evaluate(name => new Promise<number>(done => {
  const open = indexedDB.open(name)
  open.onsuccess = () => {
    const all = open.result.transaction('progress').objectStore('progress').getAll()
    all.onsuccess = () => { open.result.close(); done(JSON.stringify(all.result).split('last_review').length - 1) }
  }
}), database)
const learn = async (page: Page, root: string) => {
  await page.goto(`${root}#/block/1/words`)
  await page.locator('[data-next]').click()
  await expect(page.locator('[data-exercise]')).toBeVisible()
  await page.locator('[data-next]').click()
  await expect(page.locator('[data-exercise=choose]')).toBeVisible()
  await expect.poll(() => stored(page, 'learn-pt')).toBe(4)
}
const learned = (page: Page) => page.getByText(/Вивчено 2 слова із 20/)

test('the old address hands the progress of every course to the new one', async ({ page, baseURL }) => {
  const state = await serve(page, baseURL!, false)
  await learn(page, OLD)
  await page.goto(`${OLD}uk/#/block/1/words`)
  await page.locator('[data-next]').click()
  await expect.poll(() => stored(page, 'learn-uk')).toBeGreaterThan(0)
  await page.goto(OLD + '#/')
  await expect(page.locator('.panel')).toBeVisible()
  await expect(page.locator('[data-move]')).toHaveCount(0)

  state.newWorks = true
  await page.goto(`${OLD}?native=uk#/`)
  await page.reload()
  await expect(page.locator('[data-move]')).toBeVisible()
  await noSidewaysScroll(page)
  await page.screenshot({ path: `test-results/new/${test.info().project.name}-move.png` })
  await page.locator('[data-move-go]').click()
  await expect(page).toHaveURL(u => u.origin + '/' === NEW && !u.hash.includes('moved'))
  await expect(page.getByRole('status')).toBeVisible()
  await expect(page.locator('[data-move]')).toHaveCount(0)
  await page.screenshot({ path: `test-results/new/${test.info().project.name}-moved.png` })
  await page.goto(`${NEW}?native=uk#/`)
  await expect(learned(page)).toBeVisible()
  expect(await stored(page, 'learn-uk')).toBeGreaterThan(0)
})

test('progress at the new address is joined only after a yes', async ({ page, baseURL }) => {
  const state = await serve(page, baseURL!)
  await enter(page, NEW)
  await expect(page.locator('.panel')).toBeVisible()
  state.newWorks = false
  await learn(page, OLD)
  state.newWorks = true
  for (const yes of [false, true]) {
    await page.goto(`${OLD}#/`)
    await page.reload()
    page.once('dialog', d => void (yes ? d.accept() : d.dismiss()))
    await page.locator('[data-move-go]').click()
    await expect(page).toHaveURL(u => u.origin + '/' === NEW && !u.hash.includes('moved'))
    await expect(page.locator('.panel')).toBeVisible()
    await expect(learned(page)).toHaveCount(yes ? 1 : 0)
  }
})

test('a new visitor of the old address starts at the new one', async ({ page, baseURL }) => {
  await serve(page, baseURL!)
  await page.goto(`${OLD}en/#/welcome`)
  await expect(page).toHaveURL(u => u.href.startsWith(`${NEW}en/`))
  await expect(page.getByRole('main')).toBeVisible()
})

test('the iPhone app gives a link to paste into Safari', async ({ page, baseURL }) => {
  const state = await serve(page, baseURL!, false)
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'userAgent', { value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 27_0 like Mac OS X)' })
    Object.defineProperty(navigator, 'standalone', { value: true })
  })
  await learn(page, OLD)
  state.newWorks = true
  await page.goto(`${OLD}#/`)
  await page.reload()
  await noSidewaysScroll(page)
  await page.screenshot({ path: `test-results/new/${test.info().project.name}-move-iphone.png` })
  await page.getByRole('button', { name: 'Скопіювати посилання' }).click()
  await expect(page.getByRole('button', { name: 'Скопійовано' })).toBeVisible()
  const link = await page.evaluate(() => navigator.clipboard.readText())
  expect(link.startsWith(`${NEW}#/moved/`)).toBe(true)
})
