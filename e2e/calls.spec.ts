import { expect, test } from '@playwright/test'
import { CALLS } from '../src/content/index.ts'
import { scriptsOf } from '../src/content/types.ts'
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
  await expect(page.getByRole('link', { name: new RegExp(call.title) })).toContainText('Пройдено варіантів: 0 з 2')
})

test('calling again brings another script', async ({ page }) => {
  await enter(page)
  await page.goto('#/calls/' + call.id)
  const [first, second] = scriptsOf(call)
  const play = async (turns: typeof call.turns) => {
    await page.getByRole('button', { name: 'Почати дзвінок' }).click()
    for (const t of turns) {
      if (!t.reply) break
      await page.getByRole('button', { name: t.reply.answer, exact: true }).click()
      await page.locator('[data-next]').click()
    }
  }
  await play(first!.turns)
  await page.getByRole('button', { name: /ще раз/i }).click()
  await expect(page.getByText(second!.intro!)).toBeVisible()
  await play(second!.turns)
  await expect(page.getByText('Ви зрозуміли на слух 5 з 5 реплік.')).toBeVisible()
  await expect(page.locator('[data-call-score]')).toContainText('Цей варіант пройдено.')
  await expect(page.locator('[data-call-score]')).toContainText('Пройдено варіантів: 2 з 2')
  await page.screenshot({ path: `test-results/new/${test.info().project.name}-call-score.png` })
  await page.getByRole('link', { name: 'Інші дзвінки' }).click()
  await expect(page.getByText(`Разом пройдено 2 з ${CALLS.length * 2} варіантів`)).toBeVisible()
  await expect(page.getByRole('link', { name: new RegExp(call.title) })).toContainText('Пройдено варіантів: 2 з 2')
  await noSidewaysScroll(page)
  await page.screenshot({ path: `test-results/new/${test.info().project.name}-calls.png` })
})
test('the harder level: replies are written, compared with a sample and scored', async ({ page }) => {
  await enter(page)
  await page.goto('#/calls/' + call.id)
  await page.getByRole('button', { name: 'Складніше: писати власні відповіді' }).click()
  const box = page.locator('.exercise')
  const replies = call.turns.flatMap(t => (t.reply ? [t.reply] : []))
  const write = async (text: string) => { await box.getByRole('textbox').fill(text); await page.keyboard.press('Enter') }
  // The sample itself counts at once.
  await expect(page.getByText(replies[0]!.wrong[0])).toHaveCount(0)
  await write(replies[0]!.answer)
  await box.locator('[data-next]').click()
  // Other words: the learner compares and decides.
  await box.getByRole('button', { name: 'Підказати, що відповісти' }).click()
  await expect(box.getByText(replies[1]!.meaning)).toBeVisible()
  await write('Olá, sou eu')
  await expect(box.getByText('Olá, sou eu')).toBeVisible()
  await expect(box.getByText(replies[1]!.answer)).toBeVisible()
  await noSidewaysScroll(page)
  await box.getByRole('button', { name: 'Так, підходить' }).click()
  await write('Não sei')
  await box.getByRole('button', { name: 'Ні, не зовсім' }).click()
  // A line that was read does not count, and neither does a skipped one.
  await box.getByRole('button', { name: /Показати текст/ }).click()
  await write(replies[3]!.answer)
  await box.locator('[data-next]').click()
  await box.getByRole('button', { name: 'Не знаю' }).click()
  await box.locator('[data-next]').click()
  await expect(page.getByText('Своїми словами ви відповіли на 2 з 5 реплік.')).toBeVisible()
  await page.getByRole('link', { name: 'Інші дзвінки' }).click()
  await expect(page.getByRole('link', { name: new RegExp(call.title) })).toContainText('Своїми словами: 0 з 2')
})
