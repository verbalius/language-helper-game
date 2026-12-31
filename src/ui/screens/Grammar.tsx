import { useMemo, useState } from 'preact/hooks'
import type { Block, Grammar as GrammarLesson } from '../../content/types.ts'
import { VERBS } from '../../content/index.ts'
import { completeStep } from '../../core/path.ts'
import { introduceGaps } from '../../core/schedule.ts'
import { grammarSession } from '../../core/session.ts'
import { Page } from '../components/Page.tsx'
import { Runner } from '../components/Runner.tsx'
import { Foreign, Rich } from '../components/Text.tsx'
import { VerbTable } from '../components/VerbTable.tsx'
import { placeIn } from '../place.ts'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'
import { StepDone, useCtx } from './Lesson.tsx'

/** What a lesson says, with its tables. */
export const Explanation = ({ lesson: { body, tense, verbs = [], tables = [] } }: { lesson: GrammarLesson }) => (
  <>
    <div class="prose">{body.map(t => <p key={t}><Rich text={t} /></p>)}</div>
    {tense && verbs.map(inf => {
      const verb = VERBS.find(v => v.inf === inf)!
      return <section key={inf}><h2><Foreign>{inf}</Foreign> <span class="soft">{verb.meaning}</span></h2><VerbTable rows={verb.table(tense)} /></section>
    })}
    {tables.map(t => <section key={t.title}><h2>{t.title}</h2><VerbTable rows={t.rows.map(([person, form]) => ({ person, form, irregular: false }))} /></section>)}
  </>
)

export function Grammar({ block }: { block: Block }) {
  const { update } = useProgress()
  const ctx = useCtx()
  const { title, gaps } = block.grammar
  const place = `${block.id}/grammar`
  const [phase, setPhase] = useState<'read' | 'play' | 'done'>(() => (placeIn(place) ? 'play' : 'read'))
  const exercises = useMemo(() => grammarSession(block, ctx), [])
  if (phase === 'done') return <StepDone block={block} step="grammar" />
  if (phase === 'play') return (
    <Runner place={place} exercises={exercises} onDone={() => {
      update(p => completeStep(introduceGaps(p, gaps.map(g => g.id), new Date()), block.id, 'grammar'))
      setPhase('done')
    }} />
  )
  return (
    <Page title={title}>
      <Explanation lesson={block.grammar} />
      <div class="actions"><button class="btn" data-next onClick={() => { setPhase('play'); scrollTo(0, 0) }}>{S.grammarStart}</button></div>
    </Page>
  )
}
