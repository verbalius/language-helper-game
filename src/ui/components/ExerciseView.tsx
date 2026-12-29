import { useEffect, useState } from 'preact/hooks'
import { GAPS, ITEMS, KNOWN_FORMS } from '../../content/index.ts'
import { checkAnswer, type Check } from '../../core/answer.ts'
import type { Rate } from '../../core/schedule.ts'
import type { Exercise } from '../../core/session.ts'
import { speak } from '../../speech/speak.ts'
import { S } from '../strings.ts'
import { AnswerInput } from './AnswerInput.tsx'
import { Feedback } from './Feedback.tsx'
import { ItemCard } from './ItemCard.tsx'
import { RatingBar } from './RatingBar.tsx'
import { Example, Pt, Rich, Speak } from './Text.tsx'

export type Result = { ok: boolean; rating?: Rate; known?: boolean }
type Props<T extends Exercise = Exercise> = {
  exercise: T
  /** Present in review: days until the card returns for each rating. */
  preview?: Record<Rate, number>
  onResult: (r: Result) => void
}

const Next = ({ onClick }: { onClick: () => void }) => (
  <div class="actions"><button class="btn" data-next ref={el => el?.focus()} onClick={onClick}>{S.next}</button></div>
)

function Finish({ ok, preview, onResult }: { ok: boolean } & Pick<Props, 'preview' | 'onResult'>) {
  if (!preview) return <Next onClick={() => onResult({ ok })} />
  return <RatingBar wrong={!ok} preview={preview} onRate={rating => onResult({ ok: rating !== 'again', rating })} />
}

function Meet({ exercise, onResult }: Props<Extract<Exercise, { type: 'meet' }>>) {
  const item = ITEMS.get(exercise.itemId)!
  useEffect(() => speak(item.pt), [])
  return (
    <>
      <p class="soft">{S.meet[item.kind]}</p>
      <ItemCard item={item} />
      <div class="actions">
        <button class="btn" data-next ref={el => el?.focus({ preventScroll: true })} onClick={() => onResult({ ok: true })}>{S.next}</button>
        <button class="btn second" onClick={() => onResult({ ok: true, known: true })}>{S.known}</button>
      </div>
    </>
  )
}

function Choose({ exercise, onResult }: Props<Extract<Exercise, { type: 'choose' }>>) {
  const item = ITEMS.get(exercise.itemId)!
  const [picked, setPicked] = useState<string>()
  return (
    <>
      <p class="soft">{S.ask.choose}</p>
      <p class="big"><Pt>{item.pt}</Pt></p>
      <Speak text={item.pt} />
      {picked === undefined
        ? <div class="actions">{exercise.options.map(o => <button key={o} class="opt" onClick={() => setPicked(o)}>{o}</button>)}</div>
        : <><Feedback verdict={picked === item.uk ? 'correct' : 'wrong'} answer={item.pt} meaning={item.uk} /><Next onClick={() => onResult({ ok: picked === item.uk })} /></>}
    </>
  )
}

function Typed({ exercise, preview, onResult }: Props) {
  const gap = exercise.type === 'gap' ? GAPS.get(exercise.gapId)! : null
  const item = exercise.type === 'gap' ? null : ITEMS.get(exercise.itemId)!
  const [check, setCheck] = useState<Check>()
  const spoken = gap ? gap.text.replace('___', gap.answer) : item!.pt
  useEffect(() => { if (exercise.type === 'listen') speak(spoken) }, [])
  const submit = (text: string) => {
    // A dictation accepts only what was said, not its synonyms.
    const alts = exercise.type === 'listen' ? [] : ((gap ?? item)!.alts ?? [])
    setCheck(checkAnswer(text, gap ? gap.answer : item!.pt, alts, KNOWN_FORMS))
    speak(spoken)
  }
  const [before, after] = gap ? gap.text.split('___') : []
  return (
    <>
      <p class="soft">{S.ask[exercise.type as 'type' | 'listen' | 'gap']}</p>
      {gap && <p class="sentence"><Pt>{before}<span class="blank">{check ? gap.answer : gap.hint ? `(${gap.hint})` : '…'}</span>{after}</Pt></p>}
      {gap && <p>{gap.uk}</p>}
      {exercise.type === 'type' && <p class="prompt">{item!.uk}</p>}
      {exercise.type === 'listen' && !check && <Speak text={spoken} />}
      {check
        ? <><Feedback verdict={check.verdict} answer={check.expected} meaning={exercise.type === 'listen' ? item!.uk : undefined} /><Finish ok={check.verdict !== 'wrong'} preview={preview} onResult={onResult} /></>
        : <AnswerInput onSubmit={submit} />}
    </>
  )
}

/** Say it, or recall its meaning, then look and judge yourself. */
function Recall({ exercise, preview, onResult }: Props<Extract<Exercise, { type: 'type' | 'say' | 'listen' | 'read' }>>) {
  const item = ITEMS.get(exercise.itemId)!
  const [shown, setShown] = useState(false)
  const saying = exercise.type === 'say'
  const reveal = () => { setShown(true); speak(item.pt) }
  return (
    <>
      <p class="soft">{S.ask[exercise.type]}</p>
      <p class={saying ? 'prompt' : 'big'}>{saying ? item.uk : <Pt>{item.pt}</Pt>}</p>
      {!shown && <div class="actions"><button class="btn" data-reveal ref={el => el?.focus()} onClick={reveal}>{S.reveal}</button></div>}
      {shown && (
        <>
          <div class="card">
            <p class={saying ? 'big' : 'prompt'}>{saying ? <Pt>{item.pt}</Pt> : item.uk}</p>
            <Speak text={item.pt} />
            <Example {...item.example} />
            {item.note && <p class="aside"><Rich text={item.note} /></p>}
          </div>
          {preview
            ? <RatingBar wrong={false} preview={preview} onRate={rating => onResult({ ok: rating !== 'again', rating })} />
            : (
              <div class="actions two">
                <button class="btn second" onClick={() => onResult({ ok: false })}>{S.saidWrong}</button>
                <button class="btn" data-next ref={el => el?.focus({ preventScroll: true })} onClick={() => onResult({ ok: true })}>{S.saidRight}</button>
              </div>
            )}
        </>
      )}
    </>
  )
}

export function ExerciseView(p: Props) {
  const e = p.exercise
  if (e.type === 'meet') return <Meet {...p} exercise={e} />
  if (e.type === 'choose') return <Choose {...p} exercise={e} />
  if (e.type === 'say' || e.type === 'read') return <Recall {...p} exercise={{ type: e.type, itemId: e.itemId }} />
  return <Typed {...p} />
}
