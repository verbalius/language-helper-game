import { expect, test } from '@playwright/test'
import { BLOCKS } from '../src/content/index.ts'
import { talk } from './play.ts'

const APPS = [
  { name: 'Portuguese', root: '/', home: 'На головну', done: /^Блок \d+, .*пройдено/ },
  { name: 'Ukrainian', root: '/uk/', home: 'Início', done: /^Bloco \d+, .*concluído/ },
]
for (const app of APPS)
  test(`all 25 ${app.name} blocks open one after another and can be finished`, async ({ page }, info) => {
    test.skip(info.project.name !== 'phone', 'The size of the screen makes no difference to the path.')
    test.setTimeout(120_000)
    for (const { id } of BLOCKS) {
      await page.goto(`${app.root}#/block/${id}/conversation`)
      await talk(page, id)
      await expect(page.getByRole('link', { name: app.home }).last()).toBeVisible()
    }
    await page.goto(`${app.root}#/`)
    await expect(page.getByRole('button', { name: app.done })).toHaveCount(25)
  })
