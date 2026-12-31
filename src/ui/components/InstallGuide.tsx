import type { ComponentChildren } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { readyToCarry } from '../carry.ts'
import { canInstall, install, isIos, onInstallOffer, rememberGuide } from '../install.ts'
import type { Words } from '../start-words.ts'

const ShareIcon = () => <svg class="inline-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4M7 10H5v11h14V10h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>

/** How to add the game to the home screen, together with what has been learned so far. */
export function InstallGuide({ words, onDone }: { words: Words; onDone: () => void }) {
  const [offered, setOffered] = useState(canInstall)
  const [installed, setInstalled] = useState(false)
  useEffect(() => onInstallOffer(() => setOffered(true)), [])
  const ios = isIos()
  const [state, setState] = useState<'wait' | 'progress' | 'empty'>(ios ? 'wait' : 'empty')
  useEffect(() => { if (ios) void readyToCarry().then(any => setState(any ? 'progress' : 'empty')) }, [])
  const steps: ComponentChildren[] = ios ? words.installIos : words.installAndroid
  if (installed) return <p class="note good" role="status">{words.installed}</p>
  return (
    <>
      <h1>{words.install}</h1>
      <p>{words.installWhy}</p>
      {ios && state === 'progress' && <p class="note good" data-carries>{words.installCarries}</p>}
      {state !== 'wait' && (offered
        ? <button type="button" class="btn" data-install onClick={() => void install().then(ok => ok ? (rememberGuide(), setInstalled(true)) : setOffered(false))}>{words.installNow}</button>
        : (
          <>
            <ol class="steps-list" data-install-steps>{steps.map((s, i) => <li key={i}>{ios && i === 0 && <ShareIcon />}{s}</li>)}</ol>
            <p class="soft">{words.installFrom}</p>
          </>
        ))}
      {ios && <p class="soft">{words.installApart}</p>}
      <button type="button" class="btn second" data-skip-install onClick={onDone}>{words.installSkip}</button>
    </>
  )
}
