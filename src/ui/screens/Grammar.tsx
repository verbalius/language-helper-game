import { useMemo, useState } from 'preact/hooks'
import type { Block } from '../../content/types.ts'
import { VERBS } from '../../content/verbs.ts'
import { completeStep } from '../../core/path.ts'
import { introduceGaps } from '../../core/schedule.ts'
import { grammarSession } from '../../core/session.ts'
import { Page } from '../components/Page.tsx'
import { Runner } from '../components/Runner.tsx'
import { Pt, Rich } from '../components/Text.tsx'
import { VerbTable } from '../components/VerbTable.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'
import { StepDone, useCtx } from './Lesson.tsx'

export function Grammar({ block }: { block: Block }) {
  const { update } = useProgress()
  const ctx = useCtx()
  const { title, body, tense, verbs = [], gaps } = block.grammar
  const [phase, setPhase] = useState<'read' | 'play' | 'done'>('read')
  const exercises = useMemo(() => grammarSession(block, ctx), [])
  if (phase === 'done') return <StepDone block={block} step="grammar" />
  if (phase === 'play') return (
    <Runner exercises={exercises} onDone={() => {
      update(p => completeStep(introduceGaps(p, gaps.map(g => g.id), new Date()), block.id, 'grammar'))
      setPhase('done')
    }} />
  )
  return (
    <Page title={title}>
      <div class="prose">{body.map(t => <p key={t}><Rich text={t} /></p>)}</div>
      {tense && verbs.map(inf => {
        const verb = VERBS.find(v => v.inf === inf)!
        return <section key={inf}><h2><Pt>{inf}</Pt> <span class="soft">{verb.uk}</span></h2><VerbTable verb={verb} tense={tense} /></section>
      })}
      <div class="actions"><button class="btn" data-next onClick={() => { setPhase('play'); scrollTo(0, 0) }}>{S.grammarStart}</button></div>
    </Page>
  )
}
