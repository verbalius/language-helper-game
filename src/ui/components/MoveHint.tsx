import { useState } from 'preact/hooks'
import { isInstalled, isIos } from '../install.ts'
import { addressWithProgress, takeMovedNote } from '../move.ts'
import { S } from '../strings.ts'

/** At the old address: the way to the new one. At the new one: a word that everything arrived. */
export function MoveHint({ moving }: { moving: boolean }) {
  const [arrived] = useState(takeMovedNote)
  const [copied, setCopied] = useState(false)
  if (arrived) return <p class={`note ${arrived === 'yes' ? 'good' : 'bad'}`} role="status">{arrived === 'yes' ? S.movedIn : S.movedPart}</p>
  if (!moving) return null
  // An iPhone app opens other sites in a window of its own, which Safari knows nothing about.
  const byHand = isIos() && isInstalled()
  return (
    <div class="hint" data-move>
      <p><strong>{S.moveTitle}</strong></p>
      <p>{S.moveText}</p>
      {byHand
        ? (
          <>
            <p>{S.moveByHand}</p>
            {/* Safari allows copying only during the press itself, so it gets the promise. */}
            <button type="button" class="btn second" onClick={() => void navigator.clipboard.write([new ClipboardItem({ 'text/plain': addressWithProgress().then(a => new Blob([a], { type: 'text/plain' })) })]).then(() => setCopied(true), () => setCopied(false))}>{copied ? S.moveCopied : S.moveCopy}</button>
          </>
        )
        : <button type="button" class="btn second" data-move-go onClick={() => void addressWithProgress().then(a => { location.href = a })}>{S.moveGo}</button>}
      {isInstalled() && <p class="soft">{S.moveIcon}</p>}
    </div>
  )
}
