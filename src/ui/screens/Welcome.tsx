import { useEffect, useMemo, useState } from 'preact/hooks'
import { BLOCKS, COURSE } from '../../content/index.ts'
import { answered, blocksOf, levelQuestions, LEVELS, MISTAKES, QUESTIONS, START } from '../../core/placement.ts'
import { isNew, type Progress } from '../../core/progress.ts'
import { CLIENT_ID } from '../../storage/drive.ts'
import { DriveButton } from '../components/DriveButton.tsx'
import { Page } from '../components/Page.tsx'
import { StartScreen } from '../components/StartScreen.tsx'
import { Foreign, Rich } from '../components/Text.tsx'
import { takeOver, useRestore } from '../restore.ts'
import { go, useProgress } from '../state.ts'
import { S } from '../strings.ts'

const W = S.welcome
/** Ends the first visit, remembering what the learner chose. */
function useFinish() {
  const { update } = useProgress()
  return (choice: Partial<Progress>, path = '/') => {
    update(p => ({ ...p, welcomed: true, ...choice }))
    go(path)
  }
}

export function Welcome({ step }: { step?: string }) {
  if (step === 'start') return <Start />
  if (step === 'save') return <Save />
  if (step === 'restore') return <Restore />
  if (step === 'letters') return <Reading />
  if (step === 'level') return <Level />
  if (step === 'check') return <LevelCheck />
  return <div class="page"><main class="welcome"><StartScreen change={step === 'native'} /></main></div>
}

/** Every choice of language leads here: newcomers go on with the welcome, the others go home. */
function Start() {
  const { progress } = useProgress()
  useEffect(() => location.replace(!isNew(progress) ? '#/' : CLIENT_ID ? '#/welcome/save' : '#/welcome/letters'), [])
  return null
}

function Save() {
  const { progress } = useProgress()
  const [saved, setSaved] = useState(false)
  const [first] = useState(isNew(progress))
  const restored = saved && first && !isNew(progress)
  const onward = isNew(progress) ? '#/welcome/letters' : '#/'
  return (
    <Page title={W.save}>
      <p>{W.saveText}</p>
      <div class="actions">
        {restored && <p>{W.restored}</p>}
        {saved && <a class="btn" href={onward}>{S.next}</a>}
        <DriveButton second={saved} onDone={() => setSaved(true)} />
        {!saved && <a class="btn second" href={onward}>{W.later}</a>}
      </div>
    </Page>
  )
}

/** Finishes restoring a backup that was chosen in another app. */
function Restore() {
  const { restore, message } = useRestore()
  useEffect(() => {
    const text = takeOver()
    const result = text === null ? 'kept' : restore(text)
    if (result === 'done' || result === 'kept') go('/')
  }, [])
  return (
    <Page title={S.backup}>
      {message && <p class="note bad" role="alert">{message.text}</p>}
    </Page>
  )
}

function Reading() {
  const finish = useFinish()
  const { update } = useProgress()
  const { strings } = COURSE.letters
  return (
    <Page title={strings.canRead}>
      <p><Rich text={strings.canReadHelp} /></p>
      <div class="actions">
        <button class="btn" onClick={() => { update(p => ({ ...p, lettersKnown: true })); go('/welcome/level') }}>{strings.yes}</button>
        <button class="btn second" onClick={() => finish({ lettersKnown: false }, '/alphabet/1')}>{strings.no}</button>
      </div>
    </Page>
  )
}

function Level() {
  const finish = useFinish()
  return (
    <Page title={W.level}>
      <p>{W.levelText}</p>
      <div class="actions">
        <a class="btn" href="#/welcome/check">{W.check}</a>
        <button class="btn second" onClick={() => finish({})}>{W.beginner}</button>
      </div>
    </Page>
  )
}

function LevelCheck() {
  const finish = useFinish()
  const [at, setAt] = useState(START)
  const questions = useMemo(() => levelQuestions(BLOCKS, at.level, Math.random), [at.level])
  const { item, options } = questions[at.asked]!
  if (at.done) {
    const block = blocksOf(BLOCKS, at.level)[0]!.id
    const top = at.level === LEVELS && at.mistakes <= MISTAKES
    return (
      <Page title={W.result(at.level)}>
        <p>{top ? W.resultTop : W.resultText(S.levels[at.level - 1]!, block)}</p>
        <p class="soft">{W.resultNote}</p>
        <div class="actions">
          <button class="btn" onClick={() => finish({ startBlock: block })}>{W.startAt(block)}</button>
          {block > 1 && <button class="btn second" onClick={() => finish({ startBlock: 1 })}>{W.beginner}</button>}
        </div>
      </Page>
    )
  }
  const answer = (right: boolean) => setAt(answered(at, right))
  return (
    <Page bar={((at.level - 1) * QUESTIONS + at.asked) / (LEVELS * QUESTIONS)}>
      <div class="exercise" key={item.id} data-check={item.id}>
        <p class="soft">{W.question(at.level)}</p>
        <p class="big"><Foreign>{item.text}</Foreign></p>
        <div class="actions">
          {options.map(o => <button key={o} class="opt" onClick={() => answer(o === item.meaning)}>{o}</button>)}
          <button class="btn second" onClick={() => answer(false)}>{S.skipAnswer}</button>
        </div>
      </div>
    </Page>
  )
}
