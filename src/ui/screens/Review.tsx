import { useMemo, useState } from 'preact/hooks'
import { reviewSession } from '../../core/session.ts'
import { Page } from '../components/Page.tsx'
import { Runner } from '../components/Runner.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

export function Review() {
  const { progress } = useProgress()
  const exercises = useMemo(() => reviewSession(progress, new Date()), [])
  const [done, setDone] = useState(exercises.length === 0)
  if (done) return (
    <Page title={exercises.length ? S.reviewDone : S.nothingDue}>
      <p>{S.reviewDoneText}</p>
      <div class="actions"><a class="btn" href="#/">{S.home}</a></div>
    </Page>
  )
  return <Runner review exercises={exercises} onDone={() => setDone(true)} />
}
