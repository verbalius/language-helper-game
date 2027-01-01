import { useState } from 'preact/hooks'
import { introduce, previewDays, rate } from '../../core/schedule.ts'
import { apart, keyOf, requeue, type Exercise } from '../../core/session.ts'
import { stopSpeaking } from '../../speech/speak.ts'
import { saveNow } from '../cloud.ts'
import { keepPlace, leavePlace, placeIn } from '../place.ts'
import { useProgress } from '../state.ts'
import { ExerciseView, type Result } from './ExerciseView.tsx'
import { Page } from './Page.tsx'

/** Plays exercises until none are left. Failed ones come back at the end. With a `place`, goes on where the learner stopped. */
export function Runner({ exercises, review = false, place, onDone }: { exercises: Exercise[]; review?: boolean; place?: string; onDone: () => void }) {
  const { progress, update } = useProgress()
  const [stopped] = useState(() => (place ? placeIn(place) : undefined))
  const [queue, setQueue] = useState(stopped?.queue ?? exercises)
  const [turn, setTurn] = useState(stopped?.turn ?? 0)
  // Only the first attempt in a review is rated; the repeat is practice.
  const [rated, setRated] = useState<ReadonlySet<string>>(new Set())
  const [current, ...rest] = queue
  if (!current) return null
  const key = keyOf(current)

  const finish = (r: Result) => {
    stopSpeaking()
    const now = new Date()
    let next = rest
    if (current.type === 'meet') {
      update(p => introduce(p, [current.itemId], now, { known: r.known }))
      if (r.known) next = rest.filter(e => !('itemId' in e) || e.itemId !== current.itemId)
    } else if (r.rating && !rated.has(key)) {
      const rating = r.rating
      update(p => rate(p, key, rating, now))
      setRated(new Set(rated).add(key))
    }
    if (!r.ok) next = requeue(next, current)
    next = apart(next, current)
    setQueue(next)
    setTurn(turn + 1)
    if (place && next.length) keepPlace(place, { queue: next, turn: turn + 1 })
    if (next.length) return
    if (place) leavePlace(place)
    onDone()
    saveNow()
  }
  const preview = review && !rated.has(key) ? previewDays(progress, key, new Date()) : undefined
  return (
    <Page bar={turn / (turn + queue.length)}>
      <div class="exercise" key={turn} data-exercise={current.type} data-id={current.type === 'gap' ? current.gapId : current.type === 'verb' ? `${current.inf}/${current.tense}/${current.row}` : current.itemId}>
        <ExerciseView exercise={current} preview={preview} onResult={finish} />
      </div>
    </Page>
  )
}
