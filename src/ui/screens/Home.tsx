import { useState } from 'preact/hooks'
import { BLOCKS, CALLS, COURSE } from '../../content/index.ts'
import { blockStatus, learnedCount } from '../../core/path.ts'
import { localDay, startOfDay, STEPS, type Progress } from '../../core/progress.ts'
import { dueKeys } from '../../core/schedule.ts'
import { InstallHint } from '../components/InstallHint.tsx'
import { LanguageSwitch } from '../components/LanguageSwitch.tsx'
import { Tile } from '../components/Tile.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

const TOTAL = 25

const currentStreak = (p: Progress, now: Date) => {
  const { count, lastDay } = p.streak
  return lastDay && lastDay >= localDay(startOfDay(now, -1)) ? count : 0
}

const BACKUP_DAYS = 14
const needsBackup = (p: Progress, now: Date) =>
  Object.keys(p.cards).length >= 40 && (!p.lastBackupAt || Date.parse(p.lastBackupAt) < startOfDay(now, -BACKUP_DAYS).getTime())

export function Home() {
  const { progress } = useProgress()
  const now = new Date()
  const firstOpen = BLOCKS.find(b => blockStatus(progress, b.id) === 'open') ?? BLOCKS.at(-1)!
  const [selected, setSelected] = useState(firstOpen.id)
  const block = BLOCKS.find(b => b.id === selected)
  const status = blockStatus(progress, selected)
  const learned = block ? learnedCount(progress, block) : 0
  const due = dueKeys(progress, now).length
  const { script } = COURSE
  const letters = progress.alphabet ?? 0
  const reads = !script || letters >= script.lessons.length
  const nextStep = STEPS.find(s => !progress.blocks[selected]?.stepsDone.includes(s)) ?? 'conversation'

  const painted = (id: number) => {
    const state = blockStatus(progress, id)
    if (state !== 'open') return state === 'done' ? 1 : 0
    const b = BLOCKS.find(x => x.id === id)
    return b ? (learnedCount(progress, b) / 20) * 0.7 + ((progress.blocks[id]?.stepsDone.length ?? 0) / 4) * 0.3 : 0
  }
  return (
    <div class="page">
      <LanguageSwitch />
      <header class="top">
        <strong>{S.streak(currentStreak(progress, now))}</strong>
        <a href="#/verbs">{S.verbs}</a>
        <a href="#/settings">{S.settings}</a>
      </header>
      <main>
        <div class="panel">
          {Array.from({ length: TOTAL }, (_, i) => i + 1).map(id => {
            const title = BLOCKS.find(b => b.id === id)?.title
            return (
              <button key={id} aria-pressed={id === selected} onClick={() => setSelected(id)}
                aria-label={S.tileName(id, title, S.tile[blockStatus(progress, id)])}>
                <Tile id={id} painted={painted(id)} />
              </button>
            )
          })}
        </div>
        <p class="soft level">{S.levels[Math.floor((selected - 1) / 5)]}</p>
        <h1>{block?.title ?? S.blockMissing}</h1>
        <p class="soft">
          {status === 'done' ? S.blockDone(selected) : status === 'locked' ? S.blockLocked(selected) : S.blockLine(selected, learned)}
        </p>
        <div class="actions">
          {needsBackup(progress, now) && <a class="link" href="#/settings">{S.backupRemind}</a>}
          {!reads && <a class="btn" href={`#/alphabet/${letters + 1}`}>{letters ? script.strings.lesson(letters + 1, script.lessons.length) : script.strings.start}</a>}
          {block && status === 'open' && (
            <>
              <a class={reads ? 'btn' : 'btn second'} href={`#/block/${selected}/${nextStep}`}>{learned ? S.continue : S.start}</a>
              <a class="link" href={`#/block/${selected}`}>{S.allSteps}</a>
            </>
          )}
          {block && status === 'done' && <a class="btn second" href={`#/block/${selected}`}>{S.repeatBlock}</a>}
          {due > 0 ? <a class="btn second" href="#/review">{S.review(due)}</a> : <p class="soft center">{S.nothingDue}</p>}
          {CALLS.length > 0 && <a class="btn second" href="#/calls">{S.practiseCalls}</a>}
          {script && reads && <a class="link" href="#/alphabet">{script.strings.alphabet}</a>}
        </div>
        {Object.keys(progress.cards).length > 0 && <InstallHint />}
      </main>
    </div>
  )
}
