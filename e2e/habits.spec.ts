import { expect, test } from '@playwright/test'
import { CALLS } from '../src/content/index.ts'
import { chooseKeyboard, noSidewaysScroll, talk } from './play.ts'

const shot = (name: string) => ({ path: `test-results/new/${test.info().project.name}-${name}.png` })

test('touch screens ask once which keyboard to use, and the settings can change it', async ({ page }, info) => {
  await page.goto('/#/block/1/grammar')
  await page.locator('[data-next]').click()
  if (info.project.name === 'desktop') {
    await expect(page.locator('.board')).toBeVisible()
    return expect(page.locator('[data-keyboard-choice]')).toHaveCount(0)
  }
  await expect(page.locator('.board')).toHaveCount(0)
  await noSidewaysScroll(page)
  await page.screenshot(shot('keyboard-choice'))
  await chooseKeyboard(page, 'phone')
  await expect(page.locator('input')).toBeFocused()
  await expect(page.locator('input')).not.toHaveAttribute('inputmode', 'none')
  await expect(page.locator('.board')).toHaveCount(0)
  await page.waitForTimeout(200)
  await page.goto('/#/settings')
  await expect(page.locator('input[name=keyboard]').nth(1)).toBeChecked()
  await page.locator('input[name=keyboard]').first().check()
  await page.goto('/#/block/1/grammar')
  await page.locator('[data-next]').click()
  await expect(page.locator('[data-keyboard-choice]')).toHaveCount(0)
  // The keys lie at the very bottom of the screen.
  const box = (await page.locator('.board').boundingBox())!
  expect(Math.round(box.y + box.height)).toBe(page.viewportSize()!.height)
  expect(Math.round(box.width)).toBe(page.viewportSize()!.width)
  await expect(page.locator('input')).toHaveAttribute('inputmode', 'none')
  await page.screenshot(shot('keyboard-pt'))
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.waitForTimeout(400) // The colours change softly.
  await page.screenshot(shot('keyboard-pt-dark'))
})

test('a finished block asks when to study next and makes a calendar reminder', async ({ page }) => {
  await page.goto('/#/block/1/conversation')
  await talk(page, 1)
  await expect(page.locator('[data-study-time]')).toBeVisible()
  await noSidewaysScroll(page)
  await page.screenshot({ ...shot('study-time'), fullPage: true })
  await expect(page.locator('[data-slot]')).toHaveText(['9–10', '12–13', '16–17', '19–20'])
  await page.locator('[data-slot="19"]').click()
  await expect(page.getByRole('status')).toContainText('Щодня о 19:00')
  await page.screenshot({ ...shot('study-time-chosen'), fullPage: true })
  const [file] = await Promise.all([page.waitForEvent('download'), page.locator('[data-calendar]').click()])
  expect(file.suggestedFilename()).toBe('language-helper.ics')
  await expect(page.locator('[data-google-calendar]')).toHaveAttribute('href', /T190000/)
  // Another time, then no more questions after a block.
  await page.goto('/#/settings')
  await page.locator('input[type=time]').fill('07:30')
  await page.locator('.custom-time button').click()
  await expect(page.locator('[data-study-time] [role=status]')).toContainText('Щодня о 7:30')
  await page.goto('/#/block/1/conversation')
  await talk(page, 1)
  await expect(page.getByRole('link', { name: 'На головну' }).or(page.locator('a.btn[href="#/"]')).first()).toBeVisible()
  await expect(page.locator('[data-study-time]')).toHaveCount(0)
})

test('a slow recording shows a wheel, and pressing again does not start it over', async ({ page }) => {
  await page.addInitScript(() => {
    const log: string[] = []
    Object.assign(window, { log })
    const play = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function () { log.push(this.src); return play.call(this) }
  })
  const plays = () => page.evaluate(() => (window as unknown as { log: string[] }).log.length)
  await page.goto('/#/block/1/words')
  await expect(page.locator('[data-exercise]')).toBeVisible()
  await page.waitForTimeout(1500)
  let release = () => {}
  const held = new Promise<void>(r => { release = r })
  await page.route('**/audio/*.webm', async r => { await held; await r.continue() })
  const listen = page.getByRole('button', { name: 'Прослухати', exact: true })
  await listen.click()
  const first = await plays()
  await listen.click()
  expect(await plays()).toBe(first)
  release()
  await expect(page.locator('[data-sound]')).toHaveCount(0, { timeout: 8000 })
  await listen.click()
  expect(await plays()).toBe(first + 1)
})

test('asking to repeat is said aloud before the line, and the call survives a silent stop', async ({ page }) => {
  await page.addInitScript(() => {
    const log: string[] = []
    Object.assign(window, { log })
    const play = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function () { log.push(this.src); Object.assign(window, { player: this }); return play.call(this) }
  })
  const log = () => page.evaluate(() => (window as unknown as { log: string[] }).log)
  const call = CALLS[0]!
  await page.goto(`/#/calls/${call.id}`)
  await page.getByRole('button', { name: 'Почати дзвінок' }).click()
  await expect(page.locator('[data-ask-again] [data-sound=playing]')).toBeVisible()
  await page.screenshot(shot('call-playing'))
  // What another app does when it takes the sound.
  await page.evaluate(() => (window as unknown as { player: HTMLAudioElement }).player.pause())
  await expect(page.locator('[data-sound]')).toHaveCount(0)
  const before = (await log()).length
  await page.locator('[data-ask-again]').click()
  await expect.poll(async () => (await log()).length, { timeout: 8000 }).toBe(before + 2)
  const [asked, line] = (await log()).slice(before)
  expect(asked).toMatch(/\/audio\/\w+\.webm$/)
  expect(line).toMatch(/^blob:/)
  await expect(page.locator('[data-ask-again] [data-sound=playing]')).toBeVisible()
})
