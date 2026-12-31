import { COURSE } from '#course'
import { openDB } from 'idb'
import { emptyProgress, type Progress } from '../core/progress.ts'

const STORE = 'progress'
const KEY = 'current'
const open = (database: string) => openDB(database, 1, { upgrade: db => void db.createObjectStore(STORE) })

export type SaveResult = { ok: true; progress: Progress } | { ok: false; reason: 'stale' | 'unavailable' }

export async function loadProgress(database = COURSE.database): Promise<Progress> {
  try {
    const db = await open(database)
    try {
      return ((await db.get(STORE, KEY)) as Progress | undefined) ?? emptyProgress()
    } finally {
      db.close()
    }
  } catch {
    return emptyProgress()
  }
}

export async function saveProgress(p: Progress, database = COURSE.database): Promise<SaveResult> {
  try {
    const db = await open(database)
    try {
      const tx = db.transaction(STORE, 'readwrite')
      const stored = (await tx.store.get(KEY)) as Progress | undefined
      if ((stored?.rev ?? 0) !== p.rev) {
        await tx.done
        return { ok: false, reason: 'stale' }
      }
      const progress = { ...p, rev: p.rev + 1 }
      await tx.store.put(progress, KEY)
      await tx.done
      return { ok: true, progress }
    } finally {
      db.close()
    }
  } catch {
    return { ok: false, reason: 'unavailable' }
  }
}
