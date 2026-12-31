import { expect, test } from '@playwright/test'
import { chooseKeyboard, enter, noSidewaysScroll, playThrough, solve, talk } from './play.ts'

test('block 1 can be finished from start to end, and is still finished after a reload', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  await enter(page)
  await noSidewaysScroll(page)
  await page.getByRole('link', { name: 'Почати блок' }).click()
  for (let g = 0; g < 4; g++) {
    await playThrough(page)
    if (g < 3) await page.locator('[data-next]').click()
    const keepGoing = page.getByRole('button', { name: 'Продовжити однаково' })
    if (g === 2) await keepGoing.click()
  }
  await page.getByRole('link', { name: 'Далі: граматика' }).click()
  await noSidewaysScroll(page)
  await page.getByRole('button', { name: 'До вправ' }).click()
  expect(await playThrough(page)).toBeGreaterThanOrEqual(10)
  await page.getByRole('link', { name: 'Далі: фрази та сленг' }).click()
  await page.getByRole('button', { name: 'Продовжити однаково' }).click()
  await playThrough(page)
  await page.getByRole('link', { name: 'Далі: розмова' }).click()
  await talk(page, 1)
  await expect(page.getByRole('heading', { name: 'Блок пройдено!' })).toBeVisible()
  await page.getByRole('main').getByRole('link', { name: 'На головну' }).click()
  const check = async () => {
    await expect(page.getByRole('button', { name: /^Блок 1, .*пройдено/ })).toBeVisible()
    await expect(page.getByRole('button', { name: /^Блок 2,.*відкрито/ })).toBeVisible()
  }
  await check()
  await page.reload()
  await check()
  expect(errors).toEqual([])
})

test('a failed conversation leaves the block open and can be repeated', async ({ page }) => {
  await page.goto('/#/block/1/conversation')
  await talk(page, 1, 2)
  await expect(page.getByRole('heading', { name: 'Ще трохи' })).toBeVisible()
  await page.getByRole('button', { name: 'Спробувати ще раз' }).click()
  await talk(page, 1, 1)
  await expect(page.getByRole('heading', { name: 'Блок пройдено!' })).toBeVisible()
})

test('words come back for review the next day', async ({ page }) => {
  await page.clock.install({ time: new Date(2026, 0, 10, 12) })
  await page.goto('/#/block/1/words')
  await playThrough(page)
  await page.clock.setSystemTime(new Date(2026, 0, 11, 9))
  await page.goto('/#/')
  await page.getByRole('link', { name: 'Повторити 10 карток' }).click()
  // A wrong answer can only be rated "again", and the card is repeated.
  await expect(page.locator('[data-exercise]')).toBeVisible()
  while (await page.locator('[data-exercise=type]').count() === 0) await solve(page)
  await page.locator('input').fill('xyz')
  await page.locator('input').press('Enter')
  await expect(page.locator('[data-rate]')).toHaveCount(1)
  await page.locator('[data-rate=again]').click()
  await playThrough(page)
  await expect(page.getByRole('heading', { name: 'Усе повторено' })).toBeVisible()
  await page.getByRole('main').getByRole('link', { name: 'На головну' }).click()
  await expect(page.getByText('2 дні поспіль')).toBeVisible()
  await expect(page.getByText('На сьогодні повторень немає')).toBeVisible()
})

test('the keyboard alone is enough, and accent buttons insert at the cursor', async ({ page }) => {
  await page.goto('/#/block/1/words')
  await expect(page.locator('[data-exercise=meet]')).toBeVisible()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-exercise=choose]')).toBeVisible()
  while (await page.locator('[data-exercise=type]').count() === 0) await solve(page)
  await chooseKeyboard(page)
  await expect(page.locator('input')).toBeFocused()
  await expect(page.locator('input')).toHaveAttribute('autocorrect', 'off')
  await page.keyboard.type('xz')
  await page.keyboard.press('ArrowLeft')
  await page.getByRole('button', { name: 'ã', exact: true }).click()
  await expect(page.locator('input')).toHaveValue('xãz')
  await expect(page.locator('input')).toHaveAttribute('inputmode', 'none')
  await page.screenshot({ path: `test-results/new/${test.info().project.name}-keys-pt.png` })
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-verdict=wrong]')).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-verdict]')).toHaveCount(0)
})

test('two tabs: what is learned in either is kept', async ({ context }) => {
  const [a, b] = [await context.newPage(), await context.newPage()]
  await a.goto('/#/settings')
  await b.goto('/#/block/1/words')
  await a.getByRole('checkbox').first().click()
  await b.locator('[data-next]').click()
  await b.locator('[data-next]').click()
  await expect(b.locator('[data-exercise=choose]')).toBeVisible()
  await expect(b.getByRole('alert')).toHaveCount(0)
})
