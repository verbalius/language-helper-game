import { useEffect, useMemo, useState } from 'preact/hooks'
import { CALLS } from '../../content/index.ts'
import type { Call } from '../../content/types.ts'
import { LINES, type PhoneLine } from '../../core/phone.ts'
import { shuffle } from '../../core/shuffle.ts'
import { callTexts, keepAudio, playRecording } from '../../speech/audio.ts'
import { hangUp, speakOnPhone } from '../../speech/call.ts'
import { Feedback } from '../components/Feedback.tsx'
import { WrongPick } from '../components/Mistake.tsx'
import { Page } from '../components/Page.tsx'
import { Foreign } from '../components/Text.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

const repliesIn = (call: Call) => call.turns.filter(t => t.reply).length

export function CallList() {
  const { progress, update } = useProgress()
  const line = progress.settings.phoneLine ?? 'fair'
  const choose = (phoneLine: PhoneLine) => update(p => ({ ...p, settings: { ...p.settings, phoneLine } }))
  return (
    <Page title={S.calls}>
      <p>{S.callsIntro}</p>
      <label class="setting">
        {S.phoneLine}
        <select value={line} onChange={e => choose(e.currentTarget.value as PhoneLine)}>
          {(Object.keys(LINES) as PhoneLine[]).map(l => <option key={l} value={l}>{S.phoneLines[l]}</option>)}
        </select>
      </label>
      <ul class="steps">
        {CALLS.map(c => {
          const best = progress.calls?.[c.id]
          return (
            <li key={c.id}>
              <a href={`#/calls/${c.id}`}>
                <span>{c.title}<br /><span class="soft">{S.callLevel(c.level)}</span></span>
                {best !== undefined && <span class="soft">{S.callBest(best, repliesIn(c))}</span>}
              </a>
            </li>
          )
        })}
      </ul>
    </Page>
  )
}

export function PhoneCall({ call }: { call: Call }) {
  const { progress, update } = useProgress()
  const line = progress.settings.phoneLine ?? 'fair'
  const [at, setAt] = useState(-1)
  const [chosen, setChosen] = useState<string>()
  const [textShown, setTextShown] = useState(false)
  const [silent, setSilent] = useState(false)
  const [understood, setUnderstood] = useState(0)

  useEffect(() => {
    keepAudio(callTexts([call]))
    return hangUp
  }, [])

  const turn = call.turns[at]
  const reply = turn?.reply
  const options = useMemo(() => reply && shuffle([reply.answer, ...reply.wrong], Math.random), [at])
  const listen = async (n = at) => setSilent(!(await speakOnPhone(call.turns[n]!.text, line)))
  const goTo = (n: number) => {
    setAt(n)
    setChosen(undefined)
    setTextShown(false)
    void listen(n)
  }
  const answer = (text: string) => {
    hangUp()
    setChosen(text)
    playRecording(reply!.answer)
    // A line that had to be read was not understood by ear.
    if (text === reply!.answer && !textShown) setUnderstood(understood + 1)
  }
  const finishOrNext = () => {
    if (at + 1 === call.turns.length - 1) update(p => ({ ...p, calls: { ...p.calls, [call.id]: Math.max(p.calls?.[call.id] ?? 0, understood) } }))
    goTo(at + 1)
  }

  if (!turn) {
    return (
      <Page bar={0}>
        <div class="caller"><strong>{call.title}</strong><p class="soft">{call.intro}</p></div>
        <div class="actions"><button class="btn" onClick={() => goTo(0)}>{S.callStart}</button></div>
      </Page>
    )
  }
  if (!reply) {
    return (
      <Page title={S.callEnded}>
        <p>{S.callResult(understood, repliesIn(call))}</p>
        {call.lesson && <p class="hint">{call.lesson}</p>}
        <p class="soft">{S.callClean}</p>
        <div class="talk">
          {call.turns.flatMap((t, i) => [
            <Said key={`${i}-them`} text={t.text} meaning={t.meaning} />,
            t.reply && <Said key={`${i}-me`} text={t.reply.answer} meaning={t.reply.meaning} mine />,
          ])}
        </div>
        <div class="actions">
          <a class="btn" href="#/calls">{S.callOthers}</a>
          <button class="btn second" onClick={() => { setUnderstood(0); goTo(0) }}>{S.callAgain}</button>
        </div>
      </Page>
    )
  }
  return (
    <Page bar={at / call.turns.length}>
      <div class="caller"><strong>{call.title}</strong><p class="soft">{S.callTalking}</p></div>
      <div class="exercise" key={at} data-call-turn={at}>
        {silent && <p class="note bad" role="alert">{S.callNoSound}</p>}
        {(textShown || chosen) && <div class="talk"><Said text={turn.text} meaning={chosen && turn.meaning} /></div>}
        {chosen
          ? (
            <>
              <Feedback verdict={chosen === reply.answer ? 'correct' : 'wrong'} answer={reply.answer} meaning={reply.meaning} mistake={<WrongPick picked={chosen} right={reply.answer} foreign />} />
              <div class="actions"><button class="btn" data-next ref={el => el?.focus()} onClick={finishOrNext}>{S.next}</button></div>
            </>
          )
          : (
            <>
              <button class="btn second" onClick={() => void listen()}>{S.callRepeatHelp}: <Foreign>{S.callRepeat}</Foreign></button>
              {!textShown && <button class="link" onClick={() => setTextShown(true)}>{S.callShowText}</button>}
              <div class="actions">{options!.map(o => <button key={o} class="opt" onClick={() => answer(o)}><Foreign>{o}</Foreign></button>)}</div>
            </>
          )}
      </div>
    </Page>
  )
}

const Said = ({ text, meaning, mine }: { text: string; meaning?: string; mine?: boolean }) => (
  <button type="button" class={`say ${mine ? 'me' : ''}`} onClick={() => { hangUp(); playRecording(text) }}>
    <Foreign>{text}</Foreign>
    {meaning && <small>{meaning}</small>}
  </button>
)
