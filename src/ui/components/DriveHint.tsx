import { useState } from 'preact/hooks'
import { CLIENT_ID, signedIn } from '../../storage/drive.ts'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'
import { DriveButton } from './DriveButton.tsx'

/** Google's sign-in ends with the page, so whoever saves there is reminded at every start. The others can say no for good. */
export function useDriveHint() {
  const { progress } = useProgress()
  return Boolean(CLIENT_ID) && !signedIn() && progress.settings.drive !== 'off' && Object.keys(progress.cards).length > 0
}

export function DriveHint() {
  const { progress, update } = useProgress()
  // Stays after signing in, to say that it worked.
  const [shown] = useState(useDriveHint())
  if (!shown || progress.settings.drive === 'off') return null
  const used = progress.settings.drive === 'on'
  return (
    <div class="hint" data-drive-hint>
      <p>{used ? S.driveAgain : S.driveHint}</p>
      {/* Only for those who use Drive: the button itself already contacts Google. */}
      {used ? <DriveButton second brief /> : <a class="btn second" href="#/welcome/save">{S.drive}</a>}
      {!used && <button type="button" onClick={() => update(p => ({ ...p, settings: { ...p.settings, drive: 'off' } }))}>{S.driveNever}</button>}
    </div>
  )
}
