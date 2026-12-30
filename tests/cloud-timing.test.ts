import { afterEach, expect, test, vi } from 'vitest'
import { emptyProgress, type Progress } from '../src/core/progress.ts'

let result: object = { ok: true }
const syncs: Progress[] = []
vi.mock('../src/storage/drive.ts', () => ({
  CLIENT_ID: 'test',
  signedIn: () => 't',
  signOut: () => {},
  signIn: async () => ({ ok: true }),
  syncFile: async (_token: string, _name: string, join: (remote?: Progress) => Progress) => {
    syncs.push(join(emptyProgress()))
    await Promise.resolve()
    return result
  },
}))
vi.mock('../src/storage/store.ts', () => ({ loadProgress: async () => emptyProgress(), saveProgress: async (p: Progress) => ({ ok: true, progress: { ...p, rev: p.rev + 1 } }) }))
const { startCloud } = await import('../src/ui/cloud.ts')
const { current, update } = await import('../src/ui/state.ts')

afterEach(() => { vi.useRealTimers(); syncs.length = 0 })

test('one change is uploaded once, and a failed upload does not count as a backup', async () => {
  vi.useFakeTimers()
  startCloud()
  result = { ok: false, reason: 'failed' }
  update(p => ({ ...p, calls: { a: 1 } }))
  await vi.advanceTimersByTimeAsync(20_000)
  expect(syncs).toHaveLength(1)
  expect(current().lastBackupAt).toBeUndefined()
  result = { ok: true }
  update(p => ({ ...p, calls: { a: 2 } }))
  await vi.advanceTimersByTimeAsync(200_000)
  expect(syncs).toHaveLength(2)
  expect(current().lastBackupAt).toBeDefined()
})
