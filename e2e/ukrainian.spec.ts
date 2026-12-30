import { expect, test } from '@playwright/test'
import { LESSONS } from '../src/courses/uk/alphabet.ts'
import { noSidewaysScroll, playThrough, talk } from './play.ts'

const shot = (name: string) => ({ path: `test-results/uk/${test.info().project.name}-${name}.png`, fullPage: true })

test('from the first letter to a finished block', async ({ page }) => {
  test.setTimeout(120_000)
  await page.goto('/uk/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-PT')
  await page.locator('[data-course=uk]').click()
  await page.getByRole('link', { name: 'Mais tarde' }).click()
  await page.getByRole('button', { name: 'Não, quero aprender as letras' }).click()
  await expect(page.getByRole('heading', { name: 'Letras amigas' })).toBeVisible()
  await noSidewaysScroll(page)
  await page.screenshot(shot('letters'))
  await page.locator('[data-next]').click()
  let missed = false
  while (await page.locator('[data-letter]').count()) {
    const right = (await page.locator('[data-letter]').getAttribute('data-letter'))!
    const options = page.locator('.opt')
    if (missed) await options.getByText(right, { exact: true }).click()
    else {
      await page.screenshot(shot('quiz'))
      await options.filter({ hasNotText: right }).first().click()
      missed = true
    }
    await page.locator('[data-next]').click()
  }
  const n = LESSONS[0]!.letters.length * 2
  await expect(page.getByText(`Acertou à primeira ${n - 1} de ${n}.`)).toBeVisible()

  await page.goto('/uk/#/block/1/words')
  for (let group = 1; group <= 4; group++) {
    await playThrough(page)
    if (group < 4) await page.locator('[data-next]').click()
    if (group === 3) await page.getByRole('button', { name: 'Continuar mesmo assim' }).click()
  }
  await page.goto('/uk/#/block/1/grammar')
  await noSidewaysScroll(page)
  await page.screenshot(shot('grammar'))
  await page.locator('[data-next]').click()
  await playThrough(page)
  await page.goto('/uk/#/block/1/phrases')
  await page.getByRole('button', { name: 'Continuar mesmo assim' }).click()
  await playThrough(page)
  await page.goto('/uk/#/block/1/conversation')
  await talk(page, 1)
  await expect(page.getByText('Bloco concluído!')).toBeVisible()
})

test('typing with the keys on the screen, or with the learner’s own', async ({ page }) => {
  await page.goto('/uk/#/block/1/conversation')
  const field = page.locator('[data-turn="1"] input')
  await expect(field).toHaveAttribute('inputmode', 'none')
  for (const key of 'каву') await page.locator('.board').getByRole('button', { name: key, exact: true }).click()
  await page.getByRole('button', { name: 'espaço' }).click()
  await page.getByRole('button', { name: 'apagar' }).click()
  await page.getByRole('button', { name: 'apagar' }).click()
  await expect(field).toHaveValue('кав')
  await noSidewaysScroll(page)
  await page.screenshot(shot('keyboard'))
  await page.getByRole('button', { name: 'Usar o meu teclado ucraniano' }).click()
  await expect(page.locator('.board button')).toHaveCount(0)
  await expect(field).not.toHaveAttribute('inputmode', 'none')
  await expect(field).toHaveValue('кав')
})

test('the two apps keep separate progress', async ({ page }) => {
  await page.goto('/uk/#/settings')
  await page.getByLabel('Mostrar a leitura em letras latinas').uncheck()
  await expect.poll(() => page.evaluate(async () => (await indexedDB.databases()).map(d => d.name).sort())).toEqual(['learn-uk'])
  await page.goto('/#/settings')
  await expect(page.getByRole('heading', { level: 1 })).not.toHaveText('Definições')
})
