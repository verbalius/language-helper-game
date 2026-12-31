import { useEffect, useMemo, useRef, useState } from 'preact/hooks'
import { EXTRAS, KNOWN_FORMS } from '../../content/index.ts'
import type { Block, Line } from '../../content/types.ts'
import { checkAnswer, type Check } from '../../core/answer.ts'
import { finishConversation, PASS_MARK } from '../../core/path.ts'
import { reshuffle } from '../../core/shuffle.ts'
import { speak, stopSpeaking } from '../../speech/speak.ts'
import { AnswerInput } from '../components/AnswerInput.tsx'
import { Feedback } from '../components/Feedback.tsx'
import { TypedFeedback, WrongPick } from '../components/Mistake.tsx'
import { StudyTime } from '../components/StudyTime.tsx'
import { Page } from '../components/Page.tsx'
import { Foreign, Latin } from '../components/Text.tsx'
import { saveNow } from '../cloud.ts'
import { keepPlace, leavePlace, readPlace } from '../place.ts'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

const punctuated = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`)

export function Conversation({ block }: { block: Block }) {
  const { update } = useProgress()
  const lines = block.conversation
  const turns = lines.filter(l => l.who === 'you').length
  const place = `${block.id}/conversation`
  const [stopped] = useState(() => {
    const p = readPlace<{ at: number; correct: number }>(place)
    return p && lines[p.at]?.who === 'you' ? p : undefined
  })
  const [at, setAt] = useState(() => stopped?.at ?? lines.findIndex(l => l.who === 'you'))
  const [correct, setCorrect] = useState(stopped?.correct ?? 0)
  const [check, setCheck] = useState<Check>()
  const [given, setGiven] = useState('')
  const [result, setResult] = useState<'passed' | 'failed'>()
  const end = useRef<HTMLDivElement>(null)
  const line = lines[at] as Extract<Line, { who: 'you' }> | undefined
  const options = useMemo(() => line?.options && reshuffle(`talk ${block.id} ${at}`, line.options, line.answer), [at])

  useEffect(() => {
    const said = lines[at - 1]
    if (said?.who === 'them') speak(said.text)
    if (at > 1) end.current?.scrollIntoView({ block: 'end' })
  }, [at])

  const answer = (text: string) => {
    const c = line!.options
      ? { verdict: text === line!.answer ? 'correct' as const : 'wrong' as const, expected: line!.answer }
      : checkAnswer(text, line!.answer, line!.alts ?? [], KNOWN_FORMS)
    setCheck(c)
    setGiven(text)
    if (c.verdict !== 'wrong') setCorrect(correct + 1)
    speak(line!.answer)
  }
  const next = () => {
    stopSpeaking()
    setCheck(undefined)
    const following = lines.findIndex((l, i) => i > at && l.who === 'you')
    if (following !== -1) {
      keepPlace(place, { at: following, correct })
      return setAt(following)
    }
    leavePlace(place)
    const now = new Date()
    setResult(correct / turns >= PASS_MARK ? 'passed' : 'failed')
    update(p => finishConversation(p, block, correct, turns, now).progress)
    saveNow()
  }

  if (result) {
    const passed = result === 'passed'
    return (
      <Page title={passed ? S.talkPassed : S.talkFailed}>
        <p>{(passed ? S.talkPassedText : S.talkFailedText)(correct, turns)}</p>
        <div class="actions">
          {!passed && <button class="btn" onClick={() => { setResult(undefined); setCorrect(0); setAt(lines.findIndex(l => l.who === 'you')) }}>{S.tryAgain}</button>}
          <a class={passed ? 'btn' : 'btn second'} href="#/">{S.home}</a>
          {passed && EXTRAS.filter(x => x.after === block.id).map(x => <a key={x.id} class="btn second" href={`#/forms/${x.id}`}>{S.forms.newLesson(x.title)}</a>)}
          <a class="btn second" href={`#/block/${block.id}/ai`}>{S.ai.talk}</a>
        </div>
        {passed && <StudyTime />}
      </Page>
    )
  }
  return (
    <Page bar={at / lines.length}>
      <div class="talk">
        {lines.slice(0, at).map((l, i) => (
          <div key={i} class={`say ${l.who === 'you' ? 'me' : ''}`}>
            <Foreign>{l.who === 'them' ? l.text : punctuated(l.answer)}</Foreign>
            {l.who === 'them' && <Latin text={l.text} />}
            {l.who === 'them' && <small>{l.meaning}</small>}
          </div>
        ))}
      </div>
      <div class="exercise" key={at} data-turn={at}>
        <p>{line!.task}</p>
        {check
          ? <>{options
            ? <Feedback verdict={check.verdict} answer={punctuated(check.expected)} mistake={<WrongPick picked={given} right={line!.answer} foreign />} />
            : <TypedFeedback check={check} typed={given} answers={[line!.answer, ...(line!.alts ?? [])]} show={punctuated} />}<div class="actions"><button class="btn" data-next ref={el => el?.focus()} onClick={next}>{S.next}</button></div></>
          : options
            ? <div class="actions">{options.map(o => <button key={o} class="opt" onClick={() => answer(o)}><Foreign>{o}</Foreign></button>)}</div>
            : <AnswerInput onSubmit={answer} />}
      </div>
      <div ref={end} />
    </Page>
  )
}
