import { useMemo, useState } from 'preact/hooks'
import { BLOCKS } from '../../content/index.ts'
import { blockStatus, currentBlock, learnedCount, nextStep } from '../../core/path.ts'
import { dueKeys } from '../../core/schedule.ts'
import { portionOf, reviewSession } from '../../core/session.ts'
import { Page } from '../components/Page.tsx'
import { Runner } from '../components/Runner.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

/** One short portion at a time. After it, the learner goes on to something new or takes another. */
export function Review() {
  const { progress } = useProgress()
  const [portion, setPortion] = useState(0)
  const exercises = useMemo(() => reviewSession(progress, new Date()), [portion])
  const [done, setDone] = useState(exercises.length === 0)
  if (!done) return <Runner key={portion} review exercises={exercises} onDone={() => setDone(true)} />
  const left = dueKeys(progress, new Date()).length
  const block = currentBlock(progress, BLOCKS)
  const open = blockStatus(progress, block.id) === 'open'
  return (
    <Page title={left ? S.reviewPart : exercises.length ? S.reviewDone : S.nothingDue}>
      <p>{left ? S.reviewLeft(left) : S.reviewDoneText}</p>
      <div class="actions">
        {left > 0 && <button class="btn" onClick={() => { setPortion(portion + 1); setDone(false) }}>{S.reviewMore(portionOf(left))}</button>}
        {open && <a class={left ? 'btn second' : 'btn'} href={`#/block/${block.id}/${nextStep(progress, block.id)}`}>{learnedCount(progress, block) ? S.continue : S.start}</a>}
        <a class={left || open ? 'btn second' : 'btn'} href="#/">{S.home}</a>
      </div>
    </Page>
  )
}
