import 'fake-indexeddb/auto'
import { IDBFactory } from 'fake-indexeddb'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { makeCatalog } from '../src/content/index.ts'
import { emptyProgress } from '../src/core/progress.ts'
import { introduce } from '../src/core/schedule.ts'
import { makeBackup, readBackup } from '../src/storage/backup.ts'
import { loadProgress, saveProgress } from '../src/storage/store.ts'
import { makeBlock } from './fixtures.ts'

const sample = () => introduce(emptyProgress(), ['t01-word-0'], new Date(2026, 0, 10), {}, makeCatalog([makeBlock()]))

beforeEach(() => vi.stubGlobal('indexedDB', new IDBFactory()))
afterEach(() => vi.unstubAllGlobals())

test('starts empty, then loads what was saved', async () => {
  expect(await loadProgress()).toEqual(emptyProgress())
  const saved = await saveProgress(sample())
  expect(saved.ok && saved.progress).toEqual({ ...sample(), rev: 1 })
  expect(await loadProgress()).toEqual({ ...sample(), rev: 1 })
})
test('an older tab cannot overwrite newer progress', async () => {
  const tabA = await loadProgress()
  const tabB = await loadProgress()
  await saveProgress({ ...tabA, streak: { count: 5, lastDay: '2026-01-10' } })
  expect(await saveProgress(tabB)).toEqual({ ok: false, reason: 'stale' })
  expect((await loadProgress()).streak.count).toBe(5)
})
test('blocked storage does not stop the game', async () => {
  vi.stubGlobal('indexedDB', { open() { throw new Error('denied') } })
  expect(await loadProgress()).toEqual(emptyProgress())
  expect(await saveProgress(sample())).toEqual({ ok: false, reason: 'unavailable' })
})
test('backup round trip', () => {
  const r = readBackup(makeBackup(sample()))
  expect(r.ok && r.progress).toEqual(sample())
})
test('damaged and newer backups are refused', () => {
  const text = makeBackup(sample())
  const edit = (f: (p: any) => void) => { const d = JSON.parse(text); f(d); return JSON.stringify(d) }
  const damaged = ['', '{}', 'null', '[]', text.slice(0, 80),
    edit(d => { d.cards['t01-word-0:prod'].due = 'soon' }),
    edit(d => { d.cards['t01-word-0:prod'].stability = 'x' }),
    edit(d => { d.settings.newPerDay = -1 }),
    edit(d => { d.blocks = { 1: { stepsDone: ['x'] } } }),
    edit(d => { d.settings.sound = 'loud' }),
    edit(d => { delete d.streak })]
  for (const t of damaged) expect(readBackup(t)).toEqual({ ok: false, reason: 'damaged' })
  expect(readBackup(edit(d => { d.version = 2 }))).toEqual({ ok: false, reason: 'newer' })
})
