import { useState } from 'preact/hooks'
import { COURSE } from '../../content/index.ts'
import { S } from '../strings.ts'

const KEY = `${COURSE.database}-install-hint-hidden` // Both apps share one site, and so one storage.
const wasHidden = () => { try { return localStorage.getItem(KEY) !== null } catch { return false } }

export function InstallHint() {
  const [hidden, setHidden] = useState(wasHidden)
  const ios = /iPhone|iPad/.test(navigator.userAgent)
  const android = /Android/.test(navigator.userAgent)
  if (hidden || !(ios || android) || matchMedia('(display-mode: standalone)').matches) return null
  const hide = () => {
    try { localStorage.setItem(KEY, '1') } catch { /* shown again next time */ }
    setHidden(true)
  }
  return (
    <div class="hint">
      <p>{S.install} {ios ? S.installIos : S.installAndroid}</p>
      <button type="button" onClick={hide}>{S.installHide}</button>
    </div>
  )
}
