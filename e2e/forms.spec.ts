import { expect, test } from '@playwright/test'
import { chooseKeyboard, enter, noSidewaysScroll, playThrough, talk } from './play.ts'
import { VERBS } from '../src/content/index.ts'

const shot = (name: string) => ({ path: `test-results/new/${test.info().project.name}-forms-${name}.png`, fullPage: true })

test('the trainer asks for verb forms, explains a mistake and asks again', async ({ page }) => {
  await enter(page)
  await page.goto('/#/forms')
  await noSidewaysScroll(page)
  await page.screenshot(shot('list'))
  await expect(page.locator('.locked').first()).toBeVisible()
  await page.locator('main a[href="#/forms/train"]').click()
  await page.locator('[data-start]').click()
  const box = page.locator('[data-exercise=verb]')
  let count = 0
  while (await box.count()) {
    const [inf, tense, row] = (await box.getAttribute('data-id'))!.split('/')
    const { form } = VERBS.find(v => v.inf === inf)!.table(tense!)[Number(row)]!
    await chooseKeyboard(page)
    if (count === 0) await page.screenshot(shot('question'))
    await page.locator('input').fill(count === 0 ? 'xyz' : form)
    await page.locator('input').press('Enter')
    await expect(page.locator('[data-verdict]')).toHaveAttribute('data-verdict', count === 0 ? 'wrong' : 'correct')
    if (count === 1) await page.screenshot(shot('answer'))
    await noSidewaysScroll(page)
    await page.locator('[data-next]').click()
    count++
  }
  expect(count).toBe(11)
  await expect(page.locator('[data-start]')).toBeVisible()
})

for (const [root, native] of [['/', 'en'], ['/uk/', 'en'], ['/uk/', 'pt'], ['/en/', 'uk'], ['/en/', 'pt']] as const)
  test(`a beginner of ${root} who speaks ${native} gets a whole round`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', e => errors.push(e.message))
    await enter(page, root)
    await page.goto(`${root}?native=${native}#/verbs`)
    await noSidewaysScroll(page)
    await page.goto(`${root}?native=${native}#/forms/train`)
    await page.locator('[data-start]').click()
    // Nothing is known yet, so all ten come back once more.
    const seen = new Set<string>()
    for (let i = 0; i < 10; i++) {
      seen.add((await page.locator('[data-exercise=verb]').getAttribute('data-id'))!)
      await chooseKeyboard(page)
      await page.locator('input').fill('x')
      await page.locator('input').press('Enter')
      await page.locator('[data-next]').click()
    }
    expect(seen.size).toBe(10)
    expect(errors).toEqual([])
  })

for (const [root, block, lesson] of [['/', 13, 'x-story'], ['/uk/', 9, 'x-pronouns'], ['/en/', 5, 'x-pronouns']] as const)
  test(`finishing block ${block} of ${root} opens a lesson on forms`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', e => errors.push(e.message))
    await enter(page, root)
    await page.goto(`${root}#/forms/${lesson}`)
    await expect(page.locator('[data-next]')).toHaveCount(0)
    // As someone whose placement put them at this block.
    await page.evaluate(async ({ db, start }) => {
      await new Promise(r => setTimeout(r, 500))
      const open = indexedDB.open(db)
      await new Promise(r => { open.onsuccess = r })
      const store = open.result.objectStoreNames[0]!
      const tx = open.result.transaction(store, 'readwrite').objectStore(store)
      const [keys, values] = await Promise.all([tx.getAllKeys(), tx.getAll()].map(q => new Promise<unknown[]>(r => { q.onsuccess = () => r(q.result as unknown[]) })))
      for (const [i, v] of values!.entries()) if (v && typeof v === 'object' && 'blocks' in v) {
        const value = { ...v, startBlock: start }
        if (tx.keyPath) tx.put(value)
        else tx.put(value, keys![i] as IDBValidKey)
      }
      await new Promise(r => setTimeout(r, 200))
      open.result.close()
    }, { db: { '/': 'learn-pt', '/uk/': 'learn-uk', '/en/': 'learn-en' }[root], start: block })
    await page.goto(`${root}#/block/${block}/conversation`)
    await page.reload()
    await chooseKeyboard(page)
    await talk(page, block)
    await page.locator(`a[href="#/forms/${lesson}"]`).click()
    await noSidewaysScroll(page)
    await page.screenshot(shot(`lesson${root.replaceAll('/', '-')}`))
    await page.locator('[data-next]').click()
    expect(await playThrough(page)).toBe(12)
    await page.goto(`${root}#/forms`)
    await expect(page.locator(`a[href="#/forms/${lesson}"]`)).toContainText('✓')
    expect(errors).toEqual([])
  })
