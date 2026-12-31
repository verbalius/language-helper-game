import { useState } from 'preact/hooks'
import { isNew } from '../core/progress.ts'
import { readBackup } from '../storage/backup.ts'
import { forgetPlaces } from './place.ts'
import { useProgress } from './state.ts'
import { S } from './strings.ts'

export type Restored = 'done' | 'kept' | 'damaged' | 'newer' | 'other'

/** Puts the progress from a backup file in place of the current one, after asking when there is something to lose. */
export function useRestore() {
  const { progress, update } = useProgress()
  const [result, setResult] = useState<Restored>()
  const restore = (text: string): Restored => {
    const backup = readBackup(text)
    let outcome: Restored
    if (!backup.ok) outcome = backup.reason
    else if (!isNew(progress) && !confirm(S.backupConfirm)) outcome = 'kept'
    else {
      forgetPlaces()
      update(() => backup.progress)
      outcome = 'done'
    }
    setResult(outcome)
    return outcome
  }
  const text = result && { done: S.backupLoaded, kept: '', damaged: S.backupDamaged, newer: S.backupNewer, other: S.backupOther }[result]
  return { restore, message: text ? { ok: result === 'done', text } : undefined }
}

/** Reads the chosen file, and lets the same file be chosen again. */
export async function chosenText(input: HTMLInputElement): Promise<string | undefined> {
  const text = await input.files?.[0]?.text()
  input.value = ''
  return text
}

const HANDED_OVER = 'backup-for-the-other-app'
/** A backup of another app is opened there: they all live on one site, so this tab can carry it over. */
export const handOver = (text: string) => sessionStorage.setItem(HANDED_OVER, text)
export function takeOver(): string | null {
  const text = sessionStorage.getItem(HANDED_OVER)
  sessionStorage.removeItem(HANDED_OVER)
  return text
}
