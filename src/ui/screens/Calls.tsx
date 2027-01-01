import type { ComponentChildren } from 'preact'
import { useEffect, useMemo, useState } from 'preact/hooks'
import { CALLS, KNOWN_FORMS } from '../../content/index.ts'
import { scriptsOf, type Call, type CallTurn } from '../../content/types.ts'
import { checkAnswer, type Check } from '../../core/answer.ts'
import { callTried, nextScript, passedScripts, recordCall, toPass, type CallLevel } from '../../core/calls.ts'
import { LINES, type PhoneLine } from '../../core/phone.ts'
import type { Progress } from '../../core/progress.ts'
import { reshuffle } from '../../core/shuffle.ts'
import { askAgain, callTexts, keepAudio, playRecording } from '../../speech/audio.ts'
import { onPhone, speakOnPhone } from '../../speech/call.ts'
import { silence } from '../../speech/playing.ts'
import { AnswerInput } from '../components/AnswerInput.tsx'
import { Feedback } from '../components/Feedback.tsx'
import { WrongPick } from '../components/Mistake.tsx'
import { Page } from '../components/Page.tsx'
import { Foreign, Speaker } from '../components/Text.tsx'
import { saveNow } from '../cloud.ts'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

const repliesIn = (turns: CallTurn[]) => turns.filter(t => t.reply).length
const count = (passed: boolean[]) => passed.filter(Boolean).length
/** The script each call had last. The next time it gets another one. */
const heard = new Map<string, number>()
const takeScript = (p: Progress, call: Call) => {
  const next = nextScript(p, call, heard.get(call.id))
  heard.set(call.id, next)
  return next
}

export function CallList() {
  const { progress, update } = useProgress()
  const line = progress.settings.phoneLine ?? 'fair'
  const choose = (phoneLine: PhoneLine) => update(p => ({ ...p, settings: { ...p.settings, phoneLine } }))
  return (
    <Page title={S.calls}>
      <p>{S.callsIntro}</p>
      <p><strong>{S.callsTotal(CALLS.reduce((n, c) => n + count(passedScripts(progress, c, 'choose')), 0), CALLS.reduce((n, c) => n + scriptsOf(c).length, 0))}</strong></p>
      <label class="setting">
        {S.phoneLine}
        <select value={line} onChange={e => choose(e.currentTarget.value as PhoneLine)}>
          {(Object.keys(LINES) as PhoneLine[]).map(l => <option key={l} value={l}>{S.phoneLines[l]}</option>)}
        </select>
      </label>
      <ul class="steps">
        {CALLS.map(c => {
          const passed = passedScripts(progress, c, 'choose')
          return (
            <li key={c.id}>
              <a href={`#/calls/${c.id}`}>
                <span>{c.title}<br /><span class="soft">{S.callLevel(c.level)}</span></span>
                <span class="soft score">
                  {S.callPassed(count(passed), passed.length)}
                  {callTried(progress, c, 'write') && <><br />{S.callWrotePassed(count(passedScripts(progress, c, 'write')), passed.length)}</>}
                </span>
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
  const [level, setLevel] = useState<CallLevel>('choose')
  const [script, setScript] = useState(() => takeScript(progress, call))
  const { intro, turns } = scriptsOf(call)[script]!
  const [at, setAt] = useState(-1)
  const [chosen, setChosen] = useState<string>()
  const [textShown, setTextShown] = useState(false)
  const [silent, setSilent] = useState(false)
  const [understood, setUnderstood] = useState(0)

  useEffect(() => {
    keepAudio(callTexts([call]))
    return silence
  }, [])

  const turn = turns[at]
  const reply = turn?.reply
  const options = useMemo(() => reply && level === 'choose' && reshuffle(turn!.text, [reply.answer, ...reply.wrong], reply.answer), [at, script, level])
  const listen = async (n = at, asking?: string) => setSilent(!(await speakOnPhone(turns[n]!.text, line, asking)))
  const repeat = () => void listen(at, askAgain(call))
  const goTo = (n: number) => {
    setAt(n)
    setChosen(undefined)
    setTextShown(false)
    void listen(n)
  }
  const answer = (text: string) => {
    setChosen(text)
    playRecording(reply!.answer)
    // A line that had to be read was not understood by ear.
    if (text === reply!.answer && !textShown) setUnderstood(understood + 1)
  }
  const finishOrNext = (score = understood) => {
    if (at + 1 === turns.length - 1) {
      update(p => recordCall(p, call, level, script, score))
      saveNow()
    }
    goTo(at + 1)
  }
  const ownReply = (fits: boolean) => {
    // Here too, a line that had to be read does not count.
    const score = understood + (fits && !textShown ? 1 : 0)
    setUnderstood(score)
    finishOrNext(score)
  }
  const start = (l: CallLevel) => { setLevel(l); setUnderstood(0); goTo(0) }
  const again = () => { setScript(takeScript(progress, call)); setUnderstood(0); setAt(-1) }

  if (!turn) {
    return (
      <Page bar={0}>
        <div class="caller"><strong>{call.title}</strong><p class="soft">{intro}</p></div>
        <div class="actions">
          <button class="btn" onClick={() => start('choose')}>{S.callStart}</button>
          <button class="btn second" onClick={() => start('write')}>{S.callWrite}</button>
          <a class="btn second" href={`#/calls/${call.id}/ai`}>{S.ai.talk}</a>
        </div>
      </Page>
    )
  }
  if (!reply) {
    const replies = repliesIn(turns)
    const need = toPass(replies)
    const passed = passedScripts(progress, call, level)
    return (
      <Page title={S.callEnded}>
        <p>{(level === 'write' ? S.callWrote : S.callResult)(understood, replies)}</p>
        <p class="hint" data-call-score>
          <span>{understood >= need ? S.callScriptPassed : S.callScriptFailed(need, replies)}</span>
          <strong>{(level === 'write' ? S.callWrotePassed : S.callPassed)(count(passed), passed.length)}</strong>
        </p>
        {call.lesson && <p class="hint">{call.lesson}</p>}
        <p class="soft">{S.callClean}</p>
        <div class="talk">
          {turns.flatMap((t, i) => [
            <Said key={`${i}-them`} text={t.text} meaning={t.meaning} />,
            t.reply && <Said key={`${i}-me`} text={t.reply.answer} meaning={t.reply.meaning} mine />,
          ])}
        </div>
        <div class="actions">
          <a class="btn" href="#/calls">{S.callOthers}</a>
          <button class="btn second" onClick={again}>{S.callAgain}</button>
        </div>
      </Page>
    )
  }
  return (
    <Page bar={at / turns.length}>
      <div class="caller"><strong>{call.title}</strong><p class="soft">{level === 'write' ? S.callWriting : S.callTalking}</p></div>
      <div class="exercise" key={at} data-call-turn={at}>
        {silent && <p class="note bad" role="alert">{S.callNoSound}</p>}
        {(textShown || chosen !== undefined) && <div class="talk"><Said text={turn.text} meaning={chosen !== undefined ? turn.meaning : undefined} /></div>}
        {level === 'write'
          ? <OwnReply reply={reply} given={chosen} onAnswer={text => { setChosen(text); playRecording(reply.answer) }} onNext={ownReply} listen={<AskAgain line={turn.text} onClick={repeat} />} showText={textShown ? undefined : () => setTextShown(true)} />
          : chosen
          ? (
            <>
              <Feedback verdict={chosen === reply.answer ? 'correct' : 'wrong'} answer={reply.answer} meaning={reply.meaning} mistake={<WrongPick picked={chosen} right={reply.answer} foreign />} />
              <div class="actions"><button class="btn" data-next ref={el => el?.focus()} onClick={() => finishOrNext()}>{S.next}</button></div>
            </>
          )
          : (
            <>
              <AskAgain line={turn.text} onClick={repeat} />
              {!textShown && <button class="link" onClick={() => setTextShown(true)}>{S.callShowText}</button>}
              <div class="actions">{options && options.map(o => <button key={o} class="opt" onClick={() => answer(o)}><Foreign>{o}</Foreign></button>)}</div>
            </>
          )}
      </div>
    </Page>
  )
}

/** The learner asks aloud, and then the line comes again. */
const AskAgain = ({ line, onClick }: { line: string; onClick: () => void }) => (
  <button type="button" class="btn second" data-ask-again onClick={onClick}><Speaker of={onPhone(line)} />{S.callRepeatHelp}: <Foreign>{S.callRepeat}</Foreign></button>
)

type OwnReplyProps = {
  reply: NonNullable<CallTurn['reply']>
  given: string | undefined
  onAnswer: (text: string) => void
  onNext: (fits: boolean) => void
  listen: ComponentChildren
  showText: (() => void) | undefined
}
/** The harder level. Only the learner can tell whether other words fit too, so they compare and decide. */
function OwnReply({ reply, given, onAnswer, onNext, listen, showText }: OwnReplyProps) {
  const [idea, setIdea] = useState(false)
  if (given === undefined) {
    return (
      <>
        {listen}
        {showText && <button class="link" onClick={showText}>{S.callShowText}</button>}
        {idea ? <p class="hint">{reply.meaning}</p> : <button class="link" onClick={() => setIdea(true)}>{S.callIdea}</button>}
        <AnswerInput onSubmit={onAnswer} />
      </>
    )
  }
  const check: Check = checkAnswer(given, reply.answer, [], KNOWN_FORMS)
  if (check.verdict !== 'wrong') {
    return (
      <>
        <Feedback verdict={check.verdict} answer={reply.answer} meaning={reply.meaning} />
        <div class="actions"><button class="btn" data-next ref={el => el?.focus()} onClick={() => onNext(true)}>{S.next}</button></div>
      </>
    )
  }
  return (
    <>
      <div class="compare">
        {given && <><span class="soft">{S.callYours}</span><p><Foreign>{given}</Foreign></p></>}
        <span class="soft">{S.callSample}</span>
        <p><Foreign>{reply.answer}</Foreign><br /><small>{reply.meaning}</small></p>
      </div>
      {given
        ? (
          <>
            <p>{S.callFits}</p>
            <div class="actions">
              <button class="btn" onClick={() => onNext(true)}>{S.callFitsYes}</button>
              <button class="btn second" onClick={() => onNext(false)}>{S.callFitsNo}</button>
            </div>
          </>
        )
        : <div class="actions"><button class="btn" data-next ref={el => el?.focus()} onClick={() => onNext(false)}>{S.next}</button></div>}
    </>
  )
}

const Said = ({ text, meaning, mine }: { text: string; meaning?: string; mine?: boolean }) => (
  <button type="button" class={`say ${mine ? 'me' : ''}`} onClick={() => playRecording(text)}>
    <Speaker of={text} /><Foreign>{text}</Foreign>
    {meaning && <small>{meaning}</small>}
  </button>
)
