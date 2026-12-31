import { useEffect, useRef, useState } from 'preact/hooks'
import { ask } from '../../ai/ask.ts'
import { loadChoice } from '../../ai/keys.ts'
import type { Message, Trouble } from '../../ai/providers.ts'
import { FEEDBACK, LINE, MOST_REPLIES, OPENING, readFeedback, talkRules, teacherRules, transcript, type FeedbackText, type Scene } from '../../ai/talk.ts'
import { canSayAnything, sayAnything, stopSpeaking } from '../../speech/speak.ts'
import { AnswerInput } from '../components/AnswerInput.tsx'
import { Page } from '../components/Page.tsx'
import { Foreign, Latin, Speaker } from '../components/Text.tsx'
import { S } from '../strings.ts'

/** `raw` is the service's whole answer, given back to it as its own words. */
type Said = { from: 'ai'; text: string; meaning: string; raw: string } | { from: 'learner'; text: string }

export function AiTalk({ title, intro, scene }: { title: string; intro?: string; scene: Scene }) {
  const [choice] = useState(loadChoice)
  const [talk, setTalk] = useState<Said[]>([])
  const [phase, setPhase] = useState<'before' | 'waiting' | 'yourTurn' | 'over' | 'reading' | 'done'>('before')
  const [trouble, setTrouble] = useState<Trouble>()
  const [feedback, setFeedback] = useState<FeedbackText>()
  const [voice] = useState(canSayAnything)
  const stop = useRef<AbortController | undefined>(undefined)
  const end = useRef<HTMLDivElement>(null)
  const mine = talk.filter(t => t.from === 'learner')

  useEffect(() => () => { stop.current?.abort(); stopSpeaking() }, [])
  useEffect(() => { if (talk.length > 1) end.current?.scrollIntoView({ block: 'end' }) }, [talk, phase, trouble])

  const begin = () => {
    stop.current?.abort()
    stop.current = new AbortController()
    setTrouble(undefined)
    return stop.current.signal
  }
  const listen = async (soFar: Said[]) => {
    const signal = begin()
    setPhase('waiting')
    const messages: Message[] = [OPENING, ...soFar.map(t => ({ from: t.from, text: t.from === 'ai' ? t.raw : t.text }))]
    const got = await ask(choice!, talkRules(scene), messages, LINE, signal)
    if (signal.aborted) return
    if (!got.ok) return setTrouble(got.why)
    setTalk([...soFar, { from: 'ai', text: got.value.say, meaning: got.value.meaning, raw: got.text }])
    sayAnything(got.value.say)
    setPhase(got.value.over || soFar.filter(t => t.from === 'learner').length >= MOST_REPLIES ? 'over' : 'yourTurn')
  }
  const reply = (text: string) => {
    stopSpeaking()
    const soFar: Said[] = [...talk, { from: 'learner', text: text.trim() }]
    setTalk(soFar)
    void listen(soFar)
  }
  const review = async () => {
    const signal = begin()
    stopSpeaking()
    setPhase('reading')
    const got = await ask(choice!, teacherRules(scene), [{ from: 'learner', text: transcript(talk) }], FEEDBACK, signal)
    if (signal.aborted) return
    if (!got.ok) return setTrouble(got.why)
    setFeedback(readFeedback(got.value, mine.map(t => t.text)))
    setPhase('done')
  }
  const again = () => { setTalk([]); setFeedback(undefined); void listen([]) }

  if (!choice || phase === 'before') {
    return (
      <Page bar={0}>
        <div class="caller"><strong>{title}</strong>{intro && <p class="soft">{intro}</p>}</div>
        <p>{choice ? S.ai.talkHelp : S.ai.needKey}</p>
        {choice && !voice && <p class="soft">{S.ai.noVoice}</p>}
        <div class="actions">
          {choice ? <button class="btn" onClick={() => void listen([])}>{S.ai.start}</button> : <a class="btn" href="#/ai">{S.ai.addKey}</a>}
        </div>
      </Page>
    )
  }
  const lines = (
    <div class="talk" aria-live="polite">
      {talk.map((t, i) => (t.from === 'learner' ? <div key={i} class="say me"><Foreign>{t.text}</Foreign></div> : <Theirs key={i} text={t.text} meaning={t.meaning} voice={voice} />))}
    </div>
  )
  if (feedback) {
    return (
      <Page title={S.ai.feedback}>
        <p>{feedback.overall}</p>
        {!feedback.fixes.length && <p class="note good" role="status">{S.ai.noFixes}</p>}
        {feedback.fixes.map((f, i) => (
          <div class="slip" key={i} data-fix>
            <p><span class="soft">{S.ai.said}:</span> <Foreign>{f.said}</Foreign></p>
            <p><span class="soft">{S.ai.better}:</span> <Foreign class="better">{f.better}</Foreign></p>
            <p>{f.why}</p>
          </div>
        ))}
        <p class="soft">{S.ai.mayErr}</p>
        {lines}
        <div class="actions">
          <button class="btn" onClick={again}>{S.ai.again}</button>
          <a class="btn second" href="#/">{S.home}</a>
        </div>
      </Page>
    )
  }
  const waiting = phase === 'waiting' || phase === 'reading'
  return (
    <Page bar={mine.length / MOST_REPLIES}>
      <div class="caller"><strong>{title}</strong></div>
      {lines}
      {trouble && (
        <>
          <p class="note bad" role="alert">{S.ai.trouble[trouble]}</p>
          <div class="actions">
            <button class="btn" onClick={() => void (phase === 'reading' ? review() : listen(talk))}>{S.ai.retry}</button>
            {(trouble === 'key' || trouble === 'credit' || trouble === 'model') && <a class="btn second" href="#/ai">{S.ai.title}</a>}
          </div>
        </>
      )}
      {waiting && !trouble && <p class="soft" role="status">{phase === 'reading' ? S.ai.reading : S.ai.waiting}</p>}
      {phase === 'yourTurn' && <div class="exercise" key={talk.length}><AnswerInput onSubmit={reply} send={S.ai.send} /></div>}
      {phase === 'over' && mine.length >= MOST_REPLIES && <p class="soft">{S.ai.limit}</p>}
      {mine.length > 0 && (phase === 'yourTurn' || phase === 'over') && (
        <div class="actions"><button class={phase === 'over' ? 'btn' : 'btn second'} onClick={() => void review()}>{S.ai.finish}</button></div>
      )}
      {phase === 'over' && !mine.length && <div class="actions"><button class="btn" onClick={again}>{S.ai.again}</button></div>}
      <div ref={end} />
    </Page>
  )
}

function Theirs({ text, meaning, voice }: { text: string; meaning: string; voice: boolean }) {
  const [shown, setShown] = useState(false)
  return (
    <div class="say">
      {voice ? <button type="button" class="plain" onClick={() => sayAnything(text)}><Speaker of={text} /><Foreign>{text}</Foreign></button> : <Foreign>{text}</Foreign>}
      <Latin text={text} />
      {shown ? <small>{meaning}</small> : <button type="button" class="link" onClick={() => setShown(true)}>{S.ai.translate}</button>}
    </div>
  )
}
