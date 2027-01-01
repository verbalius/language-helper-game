import { useEffect, useState } from 'preact/hooks'
import { BLOCKS, CALLS, COURSE } from '../../content/index.ts'
import { blockStatus, canRead, currentBlock, learnedCount, nextStep } from '../../core/path.ts'
import { localDay, startOfDay, type Progress } from '../../core/progress.ts'
import { dueKeys } from '../../core/schedule.ts'
import { portionOf, reviewMinutes } from '../../core/session.ts'
import { InstallHint } from '../components/InstallHint.tsx'
import { DriveHint, useDriveHint } from '../components/DriveHint.tsx'
import { MoveHint } from '../components/MoveHint.tsx'
import { Tile } from '../components/Tile.tsx'
import { useMoving } from '../move.ts'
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
  const [now, setNow] = useState(() => new Date())
  // An app left open overnight has new cards in the morning.
  useEffect(() => {
    const look = () => { if (!document.hidden) setNow(new Date()) }
    document.addEventListener('visibilitychange', look)
    return () => document.removeEventListener('visibilitychange', look)
  }, [])
  const [selected, setSelected] = useState(() => currentBlock(progress, BLOCKS).id)
  const driveHint = useDriveHint()
  const moving = useMoving()
  const block = BLOCKS.find(b => b.id === selected)
  const status = blockStatus(progress, selected)
  const learned = block ? learnedCount(progress, block) : 0
  const due = dueKeys(progress, now).length
  const { lessons, strings } = COURSE.letters
  const letters = progress.alphabet ?? 0
  const reads = canRead(progress)
  const portion = portionOf(due)

  const painted = (id: number) => {
    const state = blockStatus(progress, id)
    if (state !== 'open') return state === 'done' ? 1 : 0
    const b = BLOCKS.find(x => x.id === id)
    return b ? (learnedCount(progress, b) / 20) * 0.7 + ((progress.blocks[id]?.stepsDone.length ?? 0) / 4) * 0.3 : 0
  }
  return (
    <div class="page">
      <header class="top">
        <strong>{S.streak(currentStreak(progress, now))}</strong>
        <a href="#/verbs">{S.verbs}</a>
        <a href="#/settings">{S.settings}</a>
      </header>
      <main>
        <MoveHint moving={moving} />
        {due > 0 && (
          <section class="today">
            <h2>{S.reviewFirst}</h2>
            <p class="soft">{due > portion ? S.reviewPile(due, portion, reviewMinutes(portion)) : S.reviewPlan(due, reviewMinutes(due))}</p>
            <a class="btn" href="#/review">{S.review(portion)}</a>
          </section>
        )}
        {(!moving || progress.settings.drive === 'on') && <DriveHint />}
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
          {!driveHint && needsBackup(progress, now) && <a class="link" href="#/settings">{S.backupRemind}</a>}
          {!reads && <a class={due ? 'btn second' : 'btn'} href={`#/alphabet/${letters + 1}`}>{letters ? strings.lesson(letters + 1, lessons.length) : strings.start}</a>}
          {block && status === 'open' && (
            <>
              <a class={reads && !due ? 'btn' : 'btn second'} href={`#/block/${selected}/${nextStep(progress, selected)}`}>{learned ? S.continue : S.start}</a>
              <a class="link" href={`#/block/${selected}`}>{S.allSteps}</a>
            </>
          )}
          {block && status === 'done' && <a class="btn second" href={`#/block/${selected}`}>{S.repeatBlock}</a>}
          {due === 0 && <p class="soft center">{S.nothingDue}</p>}
          <a class="btn second" href="#/forms">{S.forms.title}</a>
          {CALLS.length > 0 && <a class="btn second" href="#/calls">{S.practiseCalls}</a>}
          <a class="btn second" href="#/rules">{S.rules.title}</a>
          {reads && <a class="link" href="#/alphabet">{strings.alphabet}</a>}
        </div>
        {Object.keys(progress.cards).length > 0 && <InstallHint />}
      </main>
    </div>
  )
}
