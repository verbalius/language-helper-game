import type { ComponentChildren } from 'preact'
import type { Verdict } from '../../core/answer.ts'
import { S } from '../strings.ts'
import { Foreign, Latin } from './Text.tsx'

const LOOK: Record<Verdict, [icon: string, tone: string]> = {
  correct: ['✓', 'good'], accent: ['≈', 'fix'], article: ['≈', 'fix'], wrong: ['✕', 'bad'],
}
type Props = { verdict: Verdict; answer: string; meaning?: string; /** The answer with its letters marked. */ marked?: ComponentChildren; /** What exactly went wrong. */ mistake?: ComponentChildren }

export function Feedback({ verdict, answer, marked, meaning, mistake }: Props) {
  const [icon, tone] = LOOK[verdict]
  return (
    <div class={`note ${tone}`} role="status" data-verdict={verdict}>
      <span aria-hidden="true">{icon}</span>
      <div>
        <b>{S.verdict[verdict]}</b>
        <div><Foreign class="answer">{marked ?? answer}</Foreign></div>
        <Latin text={answer} />
        {meaning && <div>{meaning}</div>}
        {verdict !== 'correct' && mistake}
      </div>
    </div>
  )
}
