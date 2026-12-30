import { expect, test } from '@playwright/test'
import { CALLS } from '../src/content/index.ts'
import { audioName } from '../src/speech/audio.ts'
import { enter, noSidewaysScroll } from './play.ts'

const call = CALLS[0]!

test('a call: no text while listening, repeat, result and lasting score', async ({ page }) => {
  await enter(page)
  await page.getByRole('link', { name: 'Телефонні дзвінки' }).click()
  await page.getByLabel('Зв’язок').selectOption('bad')
  await noSidewaysScroll(page)
  await page.getByRole('link', { name: new RegExp(call.title) }).click()
  const played: string[] = []
  await page.exposeFunction('played', (src: string) => played.push(src))
  await page.evaluate(() => { const play = HTMLAudioElement.prototype.play; HTMLAudioElement.prototype.play = function () { void (window as unknown as { played: (s: string) => void }).played(this.src); return play.call(this) } })
  await page.getByRole('button', { name: 'Почати дзвінок' }).click()
  for (const [i, t] of call.turns.entries()) {
    if (!t.reply) break
    const box = page.locator(`[data-call-turn="${i}"]`)
    await expect(box).toBeVisible()
    await expect(page.getByText(t.text)).toHaveCount(0)
    if (i === 0) await box.getByRole('button', { name: /pode repetir/ }).click()
    if (i === 1) await box.getByRole('button', { name: /Показати текст/ }).click()
    await box.getByRole('button', { name: i === 2 ? t.reply.wrong[0] : t.reply.answer, exact: true }).click()
    await expect(page.getByText(t.meaning)).toBeVisible()
    // The right reply is said aloud, also after a wrong one.
    const recording = `${audioName(t.reply.answer)}.webm`
    await expect.poll(() => played.at(-1)).toContain(recording)
    if (i === 2) await expect(page.locator('[data-mistake]')).toContainText(t.reply.wrong[0])
    await expect(page.getByRole('alert')).toHaveCount(0)
    await noSidewaysScroll(page)
    await box.locator('[data-next]').click()
  }
  await expect(page.getByText('Ви зрозуміли на слух 3 з 5 реплік.')).toBeVisible()
  await noSidewaysScroll(page)
  await page.getByRole('link', { name: 'Інші дзвінки' }).click()
  await page.waitForTimeout(200)
  await page.reload()
  await expect(page.getByRole('link', { name: new RegExp(call.title) })).toContainText('Зрозуміло 3 з 5')
})
