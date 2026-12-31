import { useState } from 'preact/hooks'
import { COURSE } from '../../content/index.ts'
import { isAndroid, isInstalled, isIos } from '../install.ts'
import { WORDS } from '../start-words.ts'
import { S } from '../strings.ts'

const KEY = `${COURSE.database}-install-hint-hidden` // Both apps share one site, and so one storage.
const wasHidden = () => { try { return localStorage.getItem(KEY) !== null } catch { return false } }

export function InstallHint() {
  const [hidden, setHidden] = useState(wasHidden)
  if (hidden || !(isIos() || isAndroid()) || isInstalled()) return null
  const hide = () => {
    try { localStorage.setItem(KEY, '1') } catch { /* shown again next time */ }
    setHidden(true)
  }
  return (
    <div class="hint">
      <p>{S.install}</p>
      <a class="btn second" href="#/install">{WORDS[COURSE.native].installButton}</a>
      <button type="button" onClick={hide}>{S.installHide}</button>
    </div>
  )
}
