import { expect, test } from '@playwright/test'
import { BLOCKS } from '../src/content/index.ts'
import { talk } from './play.ts'

test('all 25 blocks open one after another and can be finished', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'The size of the screen makes no difference to the path.')
  test.setTimeout(120_000)
  for (const b of BLOCKS) {
    await page.goto(`/#/block/${b.id}/conversation`)
    await talk(page, b.id)
    await expect(page.getByRole('link', { name: 'На головну' }).last()).toBeVisible()
  }
  await page.goto('/#/')
  await expect(page.getByRole('button', { name: /^Блок \d+, .*пройдено/ })).toHaveCount(25)
})
