import { COURSE } from '../../content/index.ts'
import { useDrive } from '../cloud.ts'
import { S } from '../strings.ts'

/** One page for both apps, in both languages. */
const PRIVACY = COURSE.id === 'pt' ? 'privacy.html#uk' : '../privacy.html#pt'

export function DriveButton({ second, brief, onDone }: { second?: boolean; brief?: boolean; onDone?: () => void }) {
  const { available, state, start } = useDrive()
  if (!available) return null
  const result = typeof state === 'object' ? state : undefined
  return (
    <>
      <button type="button" class={second ? 'btn second' : 'btn'} data-drive disabled={state === 'busy'} onClick={() => void start().then(ok => ok && onDone?.())}>
        {state === 'busy' ? S.driveBusy : S.drive}
      </button>
      {!brief && <p class="soft">{S.driveHelp} <a href={PRIVACY}>{S.privacy}</a></p>}
      {result && <p class={`note ${result.ok ? 'good' : 'bad'}`} role={result.ok ? 'status' : 'alert'}>{result.ok ? S.driveDone : S.driveProblem[result.reason]}</p>}
    </>
  )
}
