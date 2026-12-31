import type { ComponentChildren } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { COURSE } from '../../content/index.ts'
import type { Native } from '../../content/native.ts'
import { courseOf, nativeIn } from '../../storage/backup.ts'
import { CLIENT_ID, loadSignIn } from '../../storage/drive.ts'
import { restoreFromDrive } from '../cloud.ts'
import { canInstall, guideSeen, install, isAndroid, isInstalled, isIos, onInstallOffer, rememberGuide } from '../install.ts'
import { chosenText, handOver, useRestore } from '../restore.ts'
import { flushed, go } from '../state.ts'
import { WORDS, type Words } from '../start-words.ts'
import { address, find, Flag, isLanguage, LANGUAGES, nativeFor, preferred, sharedPage } from './LanguageSwitch.tsx'

/** For the first visit: the language to learn, then the learner's own. Changing one's own language begins at the second question. */
export function StartScreen({ change }: { change?: boolean }) {
  const [step, setStep] = useState<'install' | 'choose' | 'drive'>(!change && (isIos() || isAndroid()) && !isInstalled() && !guideSeen() ? 'install' : 'choose')
  const [course, setCourse] = useState<Native | undefined>(change ? COURSE.id : undefined)
  const { id, lang } = find(change ? COURSE.native : preferred())
  const words = WORDS[id]
  return (
    <div class="actions" lang={lang}>
      {step === 'install' && <InstallGuide words={words} onDone={() => { rememberGuide(); setStep('choose') }} />}
      {step === 'drive' && <DriveRestore words={words} id={id} onBack={() => setStep('choose')} />}
      {step === 'choose' && (
        <>
          <h1 class="center" aria-live="polite">{course ? words.speak : words.learn}</h1>
          <div class="flags">
            {course
              ? LANGUAGES.filter(l => l.id !== course).map(l => <a key={l.id} class="btn second" data-native={l.id} lang={l.lang} href={address(course, l.id)}><Flag of={l.id} />{WORDS[l.id].names[l.id]}</a>)
              : LANGUAGES.map(l => <button key={l.id} type="button" class="btn second" data-course={l.id} onClick={() => setCourse(l.id)}><Flag of={l.id} />{words.names[l.id]}</button>)}
          </div>
          {course
            ? <button type="button" class="btn quiet" data-back onClick={() => setCourse(undefined)}>{words.back}</button>
            : <Extras words={words} id={id} onDrive={() => setStep('drive')} />}
        </>
      )}
    </div>
  )
}

function Extras({ words, id, onDrive }: { words: Words; id: Native; onDrive: () => void }) {
  const { restore } = useRestore()
  const [failed, setFailed] = useState(false)
  const load = async (input: HTMLInputElement) => {
    const text = await chosenText(input)
    if (text === undefined) return
    const result = restore(text)
    const course = courseOf(text)
    if (!isLanguage(course) || !['done', 'other'].includes(result)) return setFailed(result !== 'kept')
    const native = nativeFor(course, nativeIn(text))
    if (result === 'other') handOver(text)
    else if (native === COURSE.native) return go('/')
    else await flushed()
    location.href = address(course, native, result === 'other' ? '#/welcome/restore' : '#/')
  }
  return (
    <div class="start-extras">
      {CLIENT_ID && <button type="button" class="btn second" data-from-drive onClick={onDrive}>{words.drive}</button>}
      <label>
        <input class="hidden-file" type="file" accept="application/json,.json" onChange={e => void load(e.currentTarget)} />
        <span class="btn second">{words.restore}</span>
      </label>
      {failed && <p class="note bad" role="alert">{words.notBackup}</p>}
      <a class="btn second" href={sharedPage('donate-voice', id)}>{words.donate}</a>
    </div>
  )
}

/** A screen of its own, so that Google is contacted only by those who want this. */
function DriveRestore({ words, id, onBack }: { words: Words; id: Native; onBack: () => void }) {
  const [state, setState] = useState<'idle' | 'busy' | keyof Words['driveProblem']>('idle')
  useEffect(() => { loadSignIn().catch(() => {}) }, []) // Tried again on the press.
  const start = async () => {
    setState('busy')
    const result = await restoreFromDrive()
    if (result.ok) location.href = address(result.course, nativeFor(result.course, result.native), '#/')
    else setState(result.reason)
  }
  return (
    <>
      <h1 class="center">{words.drive}</h1>
      <p>{words.driveText} <a href={sharedPage('privacy', id)}>{words.privacy}</a></p>
      <button type="button" class="btn" data-drive-restore disabled={state === 'busy'} onClick={() => void start()}>{state === 'busy' ? words.driveBusy : words.driveOpen}</button>
      {state !== 'idle' && state !== 'busy' && <p class="note bad" role="alert">{words.driveProblem[state]}</p>}
      <button type="button" class="btn quiet" data-back onClick={onBack}>{words.goBack}</button>
    </>
  )
}

const ShareIcon = () => <svg class="inline-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4M7 10H5v11h14V10h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>

function InstallGuide({ words, onDone }: { words: Words; onDone: () => void }) {
  const [offered, setOffered] = useState(canInstall)
  const [installed, setInstalled] = useState(false)
  useEffect(() => onInstallOffer(() => setOffered(true)), [])
  const ios = isIos()
  const steps: ComponentChildren[] = ios ? words.installIos : words.installAndroid
  if (installed) return <p class="note good" role="status">{words.installed}</p>
  return (
    <>
      <h1>{words.install}</h1>
      <p>{words.installWhy} {ios && words.installFresh}</p>
      {offered
        ? <button type="button" class="btn" data-install onClick={() => void install().then(ok => ok ? (rememberGuide(), setInstalled(true)) : setOffered(false))}>{words.installNow}</button>
        : (
          <>
            <ol class="steps-list" data-install-steps>{steps.map((s, i) => <li key={i}>{ios && i === 0 && <ShareIcon />}{s}</li>)}</ol>
            <p class="soft">{words.installFrom}</p>
          </>
        )}
      <button type="button" class="btn second" data-skip-install onClick={onDone}>{words.installSkip}</button>
    </>
  )
}
