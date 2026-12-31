import { useEffect, useMemo, useState } from 'preact/hooks'
import { BLOCKS, COURSE } from '../../content/index.ts'
import { answered, blocksOf, levelQuestions, LEVELS, MISTAKES, QUESTIONS, START } from '../../core/placement.ts'
import { isNew, type Progress } from '../../core/progress.ts'
import { CLIENT_ID } from '../../storage/drive.ts'
import { DriveButton } from '../components/DriveButton.tsx'
import { Page } from '../components/Page.tsx'
import { InstallGuide } from '../components/InstallGuide.tsx'
import { address } from '../components/LanguageSwitch.tsx'
import { StartScreen } from '../components/StartScreen.tsx'
import { Foreign, Rich } from '../components/Text.tsx'
import { guideNeeded, isInstalled, isIos, rememberGuide } from '../install.ts'
import { introSeen, rememberChoice, rememberIntro, takeChoice } from '../last-course.ts'
import { takeOver, useRestore } from '../restore.ts'
import { WORDS } from '../start-words.ts'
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

/** What follows each step for a newcomer: the home screen, saving, how the game works, then the level. */
const afterLanguages = () => (guideNeeded() ? '#/welcome/shortcut' : afterShortcut())
const afterShortcut = () => (CLIENT_ID ? '#/welcome/save' : afterSaving())
const afterSaving = () => (introSeen() ? '#/welcome/letters' : '#/welcome/intro')

export function Welcome({ step, part }: { step?: string; part?: string }) {
  if (step === 'shortcut') return <Shortcut />
  if (step === 'intro') return <Intro at={Number(part ?? 1) - 1} />
  if (step === 'start') return <Start />
  if (step === 'save') return <Save />
  if (step === 'restore') return <Restore />
  if (step === 'letters') return <Reading />
  if (step === 'level') return <Level />
  if (step === 'check') return <LevelCheck />
  return <First change={step === 'native'} />
}

function First({ change }: { change: boolean }) {
  const [choice] = useState(() => (!change && isInstalled() ? takeChoice() : undefined))
  useEffect(() => { if (choice) location.replace(address(choice.course, choice.native)) }, [])
  return choice ? null : <div class="page"><main class="welcome"><StartScreen change={change} /></main></div>
}

/** Every choice of language leads here: newcomers go on with the welcome, the others go home. */
function Start() {
  const { progress } = useProgress()
  useEffect(() => {
    if (isNew(progress)) rememberChoice({ course: COURSE.id, native: COURSE.native })
    location.replace(isNew(progress) ? afterLanguages() : '#/')
  }, [])
  return null
}

/**
 * Comes after the choice of languages, to be read in one's own. An iPhone adds the page at this very address,
 * so the game opened from the home screen begins here too, and goes on from this step.
 */
function Shortcut() {
  const { progress } = useProgress()
  const [needed] = useState(() => isNew(progress) && guideNeeded())
  useEffect(() => {
    if (!needed) return location.replace(isNew(progress) ? afterShortcut() : '#/')
    // The game on an iPhone's home screen can't see the choice made here, so its address says it.
    if (isIos()) history.replaceState(null, '', `?native=${COURSE.native}${location.hash}`)
  }, [])
  if (!needed) return null
  return <Page><InstallGuide words={WORDS[COURSE.native]} onDone={() => { rememberGuide(); location.hash = afterShortcut() }} /></Page>
}

/** Shown once, and again from the settings. */
function Intro({ at }: { at: number }) {
  const { progress } = useProgress()
  const words = WORDS[COURSE.native]
  const screen = words.intro[at] ?? words.intro[0]!
  const last = at >= words.intro.length - 1
  const onward = isNew(progress) ? '#/welcome/letters' : '#/'
  return (
    <Page title={screen.title}>
      <p>{screen.lead}</p>
      <ul class="points">{screen.points.map(([name, text]) => <li key={name}><strong>{name}</strong> {text}</li>)}</ul>
      <div class="actions">
        <a class="btn" data-next href={last ? onward : `#/welcome/intro/${at + 2}`} onClick={() => last && rememberIntro()}>{last ? words.introDone : words.introNext}</a>
        {!last && <a class="btn quiet" data-skip-intro href={onward} onClick={rememberIntro}>{words.introSkip}</a>}
      </div>
    </Page>
  )
}

function Save() {
  const { progress } = useProgress()
  const [saved, setSaved] = useState(false)
  const [first] = useState(isNew(progress))
  const restored = saved && first && !isNew(progress)
  const onward = isNew(progress) ? afterSaving() : '#/'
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
