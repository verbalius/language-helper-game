import { spokenGap } from '../../speech/audio.ts'
import { useEffect, useState } from 'preact/hooks'
import { BLOCKS, COURSE, GAPS, ITEMS, KNOWN_FORMS, VERBS } from '../../content/index.ts'
import { checkAnswer, type Check } from '../../core/answer.ts'
import type { Rate } from '../../core/schedule.ts'
import type { Exercise } from '../../core/session.ts'
import { speak } from '../../speech/speak.ts'
import { S } from '../strings.ts'
import { AnswerInput } from './AnswerInput.tsx'
import { Feedback } from './Feedback.tsx'
import { TypedFeedback, WrongPick } from './Mistake.tsx'
import { ItemCard } from './ItemCard.tsx'
import { RatingBar } from './RatingBar.tsx'
import { Example, Foreign, Latin, Rich, Speak } from './Text.tsx'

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
  useEffect(() => speak(item.text), [])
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

/** The word of the same block that a wrong option belongs to. */
const wordMeaning = (meaning: string, near: string) => {
  const words = BLOCKS.find(b => b.words.some(w => w.id === near))?.words
  return words?.find(w => w.meaning === meaning)?.text
}

function Choose({ exercise, onResult }: Props<Extract<Exercise, { type: 'choose' }>>) {
  const item = ITEMS.get(exercise.itemId)!
  const [picked, setPicked] = useState<string>()
  const pick = (o: string) => { setPicked(o); speak(item.text) }
  return (
    <>
      <p class="soft">{S.ask.choose}</p>
      <p class="big"><Foreign>{item.text}</Foreign></p>
      <Latin text={item.text} />
      <Speak text={item.text} />
      {picked === undefined
        ? <div class="actions">{exercise.options.map(o => <button key={o} class="opt" onClick={() => pick(o)}>{o}</button>)}</div>
        : <><Feedback verdict={picked === item.meaning ? 'correct' : 'wrong'} answer={item.text} meaning={item.meaning} mistake={<WrongPick picked={picked} right={item.meaning} owner={wordMeaning(picked, item.id)} />} /><Next onClick={() => onResult({ ok: picked === item.meaning })} /></>}
    </>
  )
}

function Typed({ exercise, preview, onResult }: Props<Exclude<Exercise, { type: 'verb' }>>) {
  const gap = exercise.type === 'gap' ? GAPS.get(exercise.gapId)! : null
  const item = exercise.type === 'gap' ? null : ITEMS.get(exercise.itemId)!
  const [check, setCheck] = useState<Check>()
  const [typed, setTyped] = useState('')
  const spoken = gap ? spokenGap(gap) : item!.text
  useEffect(() => { if (exercise.type === 'listen') speak(spoken) }, [])
  const answer = gap ? gap.answer : item!.text
  // A dictation accepts only what was said, not its synonyms.
  const alts = exercise.type === 'listen' ? [] : ((gap ?? item)!.alts ?? [])
  const submit = (text: string) => {
    setCheck(checkAnswer(text, answer, alts, KNOWN_FORMS))
    setTyped(text)
    speak(spoken)
  }
  const [before, after] = gap ? gap.text.split('___') : []
  return (
    <>
      <p class="soft">{S.ask[exercise.type as 'type' | 'listen' | 'gap']}</p>
      {gap && <p class="sentence"><Foreign>{before}<span class="blank">{check ? gap.answer : gap.hint ? `(${gap.hint})` : '…'}</span>{after}</Foreign></p>}
      {gap && <p>{gap.meaning}</p>}
      {exercise.type === 'type' && <p class="prompt">{item!.meaning}</p>}
      {exercise.type === 'listen' && !check && <Speak text={spoken} />}
      {check
        ? <><TypedFeedback check={check} typed={typed} answers={[answer, ...alts]} tense={exercise.type === 'gap' ? exercise.tense : undefined} meaning={exercise.type === 'listen' ? item!.meaning : undefined} /><Finish ok={check.verdict !== 'wrong'} preview={preview} onResult={onResult} /></>
        : <AnswerInput onSubmit={submit} />}
    </>
  )
}

/** A form from the verb's table, in a sentence that shows the time. It has no recording. */
function VerbForm({ exercise: { inf, tense, row, who }, onResult }: Props<Extract<Exercise, { type: 'verb' }>>) {
  const verb = VERBS.find(v => v.inf === inf)!
  const { form, alts = [] } = verb.table(tense)[row]!
  const [check, setCheck] = useState<Check>()
  const [typed, setTyped] = useState('')
  const [before, after] = COURSE.trainer.frames[tense]!.replace('{p}', who).split('___')
  return (
    <>
      <p class="soft">{S.forms.ask}</p>
      <p class="sentence"><Foreign>{before}<span class="blank">{check ? form : `(${inf})`}</span>{after}</Foreign></p>
      <p><b>{S.tenses[tense]}</b><br /><span class="soft"><Foreign>{inf}</Foreign> – {verb.meaning}</span></p>
      {check
        ? <><TypedFeedback check={check} typed={typed} answers={[form, ...alts]} tense={tense} /><Next onClick={() => onResult({ ok: check.verdict !== 'wrong' })} /></>
        : <AnswerInput onSubmit={text => { setCheck(checkAnswer(text, form, alts, KNOWN_FORMS)); setTyped(text) }} />}
    </>
  )
}

/** Say it, or recall its meaning, then look and judge yourself. */
function Recall({ exercise, preview, onResult }: Props<Extract<Exercise, { type: 'type' | 'say' | 'listen' | 'read' }>>) {
  const item = ITEMS.get(exercise.itemId)!
  const [shown, setShown] = useState(false)
  const saying = exercise.type === 'say'
  const reveal = () => { setShown(true); speak(item.text) }
  return (
    <>
      <p class="soft">{S.ask[exercise.type]}</p>
      <p class={saying ? 'prompt' : 'big'}>{saying ? item.meaning : <Foreign>{item.text}</Foreign>}</p>
      {!shown && <div class="actions"><button class="btn" data-reveal ref={el => el?.focus()} onClick={reveal}>{S.reveal}</button></div>}
      {shown && (
        <>
          <div class="card">
            <p class={saying ? 'big' : 'prompt'}>{saying ? <Foreign>{item.text}</Foreign> : item.meaning}</p>
            <Speak text={item.text} />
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
  if (e.type === 'verb') return <VerbForm {...p} exercise={e} />
  if (e.type === 'choose') return <Choose {...p} exercise={e} />
  if (e.type === 'say' || e.type === 'read') return <Recall {...p} exercise={{ type: e.type, itemId: e.itemId }} />
  return <Typed {...p} exercise={e} />
}
