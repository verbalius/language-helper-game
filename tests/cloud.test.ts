import { expect, test } from 'vitest'
import { emptyProgress, type Progress } from '../src/core/progress.ts'
import { merge } from '../src/core/merge.ts'
import { syncFile } from '../src/storage/drive.ts'
import { makeBackup, readBackup } from '../src/storage/backup.ts'

const card = (last_review: string, reps: number) => ({ due: last_review, last_review, stability: 1, difficulty: 1, scheduled_days: 1, learning_steps: 0, reps, lapses: 0, state: 2 })
const make = (change: object) => ({ ...emptyProgress(), ...change }) as Progress

test('merging keeps the newest card and everything finished on either device', () => {
  const here = make({ rev: 7, cards: { 'a:rec': card('2026-12-20T10:00:00.000Z', 2), 'b:rec': card('2026-12-20T10:00:00.000Z', 1) }, blocks: { 1: { stepsDone: ['words'] } }, calls: { x: 3 }, streak: { count: 2, lastDay: '2026-12-20' }, today: { day: '2026-12-20', newCount: 5 } })
  const there = make({ rev: 90, cards: { 'a:rec': card('2026-12-21T10:00:00.000Z', 5), 'c:rec': card('2026-12-19T10:00:00.000Z', 1) }, blocks: { 1: { stepsDone: ['grammar'], completedAt: '2026-12-21T10:00:00.000Z' }, 2: { stepsDone: [] } }, calls: { x: 1, y: 4 }, streak: { count: 3, lastDay: '2026-12-21' }, today: { day: '2026-12-21', newCount: 1 }, alphabet: 2 })
  const m = merge(here, there)
  expect(Object.keys(m.cards).sort()).toEqual(['a:rec', 'b:rec', 'c:rec'])
  expect(m.cards['a:rec']!.reps).toBe(5)
  expect(m.blocks[1]).toEqual({ stepsDone: ['words', 'grammar'], completedAt: '2026-12-21T10:00:00.000Z' })
  expect(m.blocks[2]).toBeDefined()
  expect(m.calls).toEqual({ x: 3, y: 4 })
  expect(m.streak).toEqual({ count: 3, lastDay: '2026-12-21' })
  expect(m.today).toEqual({ day: '2026-12-21', newCount: 1 })
  expect(m.alphabet).toBe(2)
  expect(m.rev).toBe(7)
  expect(merge(m, there)).toEqual(m)
})

/** Google Drive with at most one file. */
function fakeDrive(content?: string, fail?: number) {
  const calls: string[] = []
  const drive = { content, calls }
  const request = async (url: string, init: RequestInit = {}) => {
    calls.push(`${init.method ?? 'GET'} ${new URL(url).pathname}`)
    if (fail) return new Response('no', { status: fail })
    if (init.method === 'POST' || init.method === 'PATCH') {
      const body = String(init.body)
      drive.content = body.includes('\r\n') ? body.split('\r\n\r\n')[2]!.split('\r\n--')[0] : body
      return Response.json({ id: 'f1' })
    }
    if (url.includes('alt=media')) return new Response(drive.content)
    return Response.json({ files: drive.content === undefined ? [] : [{ id: 'f1' }] })
  }
  return { drive, request: request as typeof fetch }
}

test('the first sync creates the file, the next one joins both devices', async () => {
  const { drive, request } = fakeDrive()
  const a = make({ calls: { x: 1 } })
  expect(await syncFile('t', 'learn-pt.json', () => a, request)).toEqual({ ok: true })
  expect(JSON.parse(drive.content!).calls).toEqual({ x: 1 })
  let b = make({ calls: { y: 2 } })
  expect(await syncFile('t', 'learn-pt.json', remote => (b = remote ? merge(b, remote) : b), request)).toEqual({ ok: true })
  expect(b.calls).toEqual({ x: 1, y: 2 })
  expect(JSON.parse(drive.content!).calls).toEqual({ x: 1, y: 2 })
})
test('a damaged or newer file in Drive is never overwritten', async () => {
  for (const [text, reason] of [['{oops', 'damaged'], [JSON.stringify({ version: 2 }), 'newer']] as const) {
    const { drive, request } = fakeDrive(text)
    expect(await syncFile('t', 'learn-pt.json', () => emptyProgress(), request)).toEqual({ ok: false, reason })
    expect(drive.content).toBe(text)
  }
})
test('an expired sign-in and a broken network are told apart', async () => {
  expect(await syncFile('t', 'f', () => emptyProgress(), fakeDrive(makeBackup(emptyProgress()), 401).request)).toEqual({ ok: false, reason: 'signin' })
  expect(await syncFile('t', 'f', () => emptyProgress(), fakeDrive(undefined, 500).request)).toEqual({ ok: false, reason: 'failed' })
  expect(await syncFile('t', 'f', () => emptyProgress(), () => Promise.reject(new TypeError('offline')))).toEqual({ ok: false, reason: 'failed' })
})
test('days learned on two devices make one streak', () => {
  const streak = (a: [number, string], b: [number, string]) => merge(make({ streak: { count: a[0], lastDay: a[1] } }), make({ streak: { count: b[0], lastDay: b[1] } })).streak
  expect(streak([1, '2026-12-30'], [40, '2026-12-29'])).toEqual({ count: 41, lastDay: '2026-12-30' })
  expect(streak([40, '2026-12-28'], [1, '2026-12-30'])).toEqual({ count: 1, lastDay: '2026-12-30' })
  expect(streak([3, '2026-12-30'], [10, '2026-12-29'])).toEqual({ count: 11, lastDay: '2026-12-30' })
})
test('a full Drive and a missing permission are told apart', async () => {
  const refuse = (reason: string) => (async () => Response.json({ error: { errors: [{ reason }] } }, { status: 403 })) as unknown as typeof fetch
  for (const [reason, expected] of [['storageQuotaExceeded', 'full'], ['insufficientPermissions', 'signin'], ['accessNotConfigured', 'failed']] as const)
    expect(await syncFile('t', 'f', () => emptyProgress(), refuse(reason))).toEqual({ ok: false, reason: expected })
})
test('the backup of the other app is refused, an old one without a name is Portuguese', () => {
  const own = JSON.parse(makeBackup(emptyProgress()))
  expect(readBackup(JSON.stringify(own))).toEqual({ ok: true, progress: emptyProgress() })
  expect(readBackup(JSON.stringify({ ...own, course: 'uk' }))).toEqual({ ok: false, reason: 'other' })
  expect(readBackup(JSON.stringify(emptyProgress())).ok).toBe(true)
})
