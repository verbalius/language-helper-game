import { useMemo, useState } from 'preact/hooks'
import { BLOCKS, EXTRAS } from '../../content/index.ts'
import type { Extra } from '../../content/extra.ts'
import { extraDone, extraOpen, visibleTenses } from '../../core/path.ts'
import { introduceGaps, touchStreak } from '../../core/schedule.ts'
import { extraSession, type Exercise } from '../../core/session.ts'
import { ROUND, trainable, trainerSession, verbsMet } from '../../core/trainer.ts'
import { Page } from '../components/Page.tsx'
import { Runner } from '../components/Runner.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'
import { Explanation } from './Grammar.tsx'

/** Everything on changing words: the verb trainer and the lessons beside the blocks. */
export function Forms() {
  const { progress } = useProgress()
  return (
    <Page title={S.forms.title}>
      <p>{S.forms.intro}</p>
      <div class="actions"><a class="btn" href="#/forms/train">{S.forms.train}</a></div>
      <h2>{S.forms.lessons}</h2>
      <ul class="steps">
        {EXTRAS.map(x => (
          <li key={x.id}>
            {extraOpen(progress, x)
              ? <a href={`#/forms/${x.id}`}><span>{x.title}</span>{extraDone(progress, x) && <span class="soft">✓ {S.stepDone}</span>}</a>
              : <div class="locked"><span>{x.title}<br /><span class="soft">{S.forms.opensAfter(x.after)}</span></span></div>}
          </li>
        ))}
      </ul>
    </Page>
  )
}

export function ExtraLesson({ extra }: { extra: Extra }) {
  const { update } = useProgress()
  const [phase, setPhase] = useState<'read' | 'play' | 'done'>('read')
  const exercises = useMemo(() => extraSession(extra), [])
  if (phase === 'play') return (
    <Runner place={extra.id} exercises={exercises} onDone={() => {
      update(p => introduceGaps(p, extra.gaps.map(g => g.id), new Date()))
      setPhase('done')
    }} />
  )
  if (phase === 'done') return (
    <Page title={S.forms.lessonDone}>
      <p>{S.forms.lessonDoneText}</p>
      <div class="actions">
        <a class="btn" href="#/forms/train">{S.forms.train}</a>
        <a class="btn second" href="#/">{S.home}</a>
      </div>
    </Page>
  )
  return (
    <Page title={extra.title}>
      <Explanation lesson={extra} />
      <div class="actions"><button class="btn" data-next onClick={() => { setPhase('play'); scrollTo(0, 0) }}>{S.grammarStart}</button></div>
    </Page>
  )
}

const ALL = ''
export function Trainer() {
  const { progress, update } = useProgress()
  const tenses = trainable(visibleTenses(progress, BLOCKS, EXTRAS))
  const [tense, setTense] = useState(ALL)
  const [round, setRound] = useState<Exercise[]>()
  const [done, setDone] = useState(false)
  const start = () => {
    setRound(trainerSession(verbsMet(progress, BLOCKS), tense ? [tense] : tenses, Math.random))
    setDone(false)
    scrollTo(0, 0)
  }
  if (round && !done) return <Runner exercises={round} onDone={() => { update(p => touchStreak(p, new Date())); setDone(true) }} />
  return (
    <Page title={done ? S.forms.finished : S.forms.train}>
      <p>{done ? S.forms.finishedText : S.forms.trainHelp(ROUND)}</p>
      <label class="setting">
        {S.forms.tense}
        <select value={tense} onChange={e => setTense(e.currentTarget.value)}>
          <option value={ALL}>{S.forms.allTenses}</option>
          {tenses.map(t => <option key={t} value={t}>{S.tenses[t]}</option>)}
        </select>
      </label>
      <div class="actions">
        <button class="btn" data-start onClick={start}>{done ? S.forms.again : S.forms.start}</button>
        {done && <a class="btn second" href="#/">{S.home}</a>}
      </div>
    </Page>
  )
}
