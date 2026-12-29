import { useEffect } from 'preact/hooks'
import type { Rate } from '../../core/schedule.ts'
import { days, S } from '../strings.ts'

const ALL: Rate[] = ['again', 'hard', 'good', 'easy']

export function RatingBar({ wrong, preview, onRate }: { wrong: boolean; preview: Record<Rate, number>; onRate: (r: Rate) => void }) {
  const offered = wrong ? ALL.slice(0, 1) : ALL
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      const rate = offered[Number(e.key) - 1]
      if (rate && !e.repeat) onRate(rate)
    }
    addEventListener('keydown', listener)
    return () => removeEventListener('keydown', listener)
  })
  if (wrong) return (
    <div class="actions">
      <p class="soft">{S.onlyAgain}</p>
      <button class="btn" data-rate="again" ref={el => el?.focus()} onClick={() => onRate('again')}>{S.next}</button>
    </div>
  )
  return (
    <div class="actions">
      <p class="soft">{S.howEasy}</p>
      <div class="rate">
        {offered.map(r => (
          <button key={r} data-rate={r} ref={r === 'good' ? el => el?.focus() : undefined} onClick={() => onRate(r)}>{S.rate[r]}<small>{days(preview[r])}</small></button>
        ))}
      </div>
    </div>
  )
}
