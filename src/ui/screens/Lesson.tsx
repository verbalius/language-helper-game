import { useMemo, useState } from 'preact/hooks'
import type { Block } from '../../content/types.ts'
import { completeStep, isKnown, isLearned } from '../../core/path.ts'
import { STEPS, type Step } from '../../core/progress.ts'
import { newLeftToday } from '../../core/schedule.ts'
import { phraseSession, wordSession, type Ctx, type Exercise } from '../../core/session.ts'
import { Page } from '../components/Page.tsx'
import { Runner } from '../components/Runner.tsx'
import { placeIn } from '../place.ts'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

export function useCtx(): Ctx {
  const { progress } = useProgress()
  return { hideVulgar: progress.settings.hideVulgar, random: Math.random }
}

export function StepDone({ block, step }: { block: Block; step: Step }) {
  const next = STEPS[STEPS.indexOf(step) + 1]!
  return (
    <Page title={S.stepFinished}>
      <div class="actions">
        <a class="btn" href={`#/block/${block.id}/${next}`}>{S.nextStep(S.steps[next])}</a>
        <a class="btn second" href="#/">{S.home}</a>
      </div>
    </Page>
  )
}

function Limit({ onContinue }: { onContinue: () => void }) {
  return (
    <Page title={S.limitTitle}>
      <p>{S.limitText}</p>
      <div class="actions">
        <a class="btn" href="#/">{S.home}</a>
        <button class="btn second" onClick={onContinue}>{S.limitContinue}</button>
      </div>
    </Page>
  )
}

type Group = 0 | 1 | 2 | 3
const GROUPS: Group[] = [0, 1, 2, 3]

export function Words({ block }: { block: Block }) {
  const { progress, update } = useProgress()
  const ctx = useCtx()
  const met = (g: Group) => block.words.slice(g * 5, g * 5 + 5).every(w => isLearned(progress, w))
  const place = (g: Group) => `${block.id}/words/${g + 1}`
  const repeats = Boolean(progress.blocks[block.id]?.stepsDone.includes('words'))
  // All words met, but the practice left unfinished: the last group, not the first one again.
  const [group, setGroup] = useState<Group>(() => GROUPS.find(g => placeIn(place(g))) ?? GROUPS.find(g => !met(g)) ?? (repeats ? 0 : 3))
  const [phase, setPhase] = useState<'play' | 'pause' | 'done'>('play')
  const [ignoreLimit, setIgnoreLimit] = useState(false)
  /** Without the words already met, and without any practice of those the learner knows. */
  const remaining = (all: Exercise[]) => {
    const wordOf = (e: Exercise) => block.words.find(w => 'itemId' in e && w.id === e.itemId)!
    const unmet = all.filter(e => e.type !== 'meet' || !isLearned(progress, wordOf(e)))
    const left = repeats ? unmet : unmet.filter(e => !isKnown(progress, wordOf(e)))
    return left.length ? left : unmet
  }
  // Fixed at the start of a group, so that progress made during it doesn't reshuffle the session.
  const start = useMemo(() => ({
    isNew: !met(group),
    exercises: remaining(wordSession(block, group, ctx)),
    overLimit: newLeftToday(progress, new Date()) === 0,
  }), [group])

  if (phase === 'done') return <StepDone block={block} step="words" />
  if (phase === 'pause') return (
    <Page title={S.groupDone(group + 1)}>
      <div class="actions">
        <button class="btn" data-next ref={el => el?.focus()} onClick={() => { setGroup((group + 1) as Group); setPhase('play') }}>{S.nextGroup}</button>
        <a class="btn second" href="#/">{S.home}</a>
      </div>
    </Page>
  )
  if (start.isNew && start.overLimit && !ignoreLimit) return <Limit onContinue={() => setIgnoreLimit(true)} />
  return (
    <Runner key={group} place={place(group)} exercises={start.exercises} onDone={() => {
      if (group < 3) return setPhase('pause')
      update(p => completeStep(p, block.id, 'words'))
      setPhase('done')
    }} />
  )
}

export function Phrases({ block }: { block: Block }) {
  const { progress, update } = useProgress()
  const ctx = useCtx()
  const [done, setDone] = useState(false)
  const [ignoreLimit, setIgnoreLimit] = useState(false)
  const start = useMemo(() => ({
    exercises: phraseSession(block, ctx),
    overLimit: newLeftToday(progress, new Date()) === 0 && !isLearned(progress, block.phrases[0]!),
  }), [])
  if (done) return <StepDone block={block} step="phrases" />
  if (start.overLimit && !ignoreLimit) return <Limit onContinue={() => setIgnoreLimit(true)} />
  return (
    <Runner place={`${block.id}/phrases`} exercises={start.exercises} onDone={() => {
      update(p => completeStep(p, block.id, 'phrases'))
      setDone(true)
    }} />
  )
}
