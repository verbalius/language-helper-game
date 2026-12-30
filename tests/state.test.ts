import 'fake-indexeddb/auto'
import { expect, test } from 'vitest'
import { loadProgress, saveProgress } from '../src/storage/store.ts'
import { current, startProgress, update } from '../src/ui/state.ts'

test('an answer given in one tab survives a save made in another', async () => {
  await startProgress()
  const other = await loadProgress()
  await saveProgress({ ...other, calls: { theirs: 3 } })
  update(p => ({ ...p, calls: { ...p.calls, mine: 5 } }))
  await expect.poll(async () => (await loadProgress()).calls).toEqual({ theirs: 3, mine: 5 })
  expect(current().calls).toEqual({ theirs: 3, mine: 5 })
})
