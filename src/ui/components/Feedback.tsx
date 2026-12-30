import type { Verdict } from '../../core/answer.ts'
import { S } from '../strings.ts'
import { Foreign, Latin } from './Text.tsx'

const LOOK: Record<Verdict, [icon: string, tone: string]> = {
  correct: ['✓', 'good'], accent: ['≈', 'fix'], article: ['≈', 'fix'], wrong: ['✕', 'bad'],
}

export function Feedback({ verdict, answer, meaning }: { verdict: Verdict; answer: string; meaning?: string }) {
  const [icon, tone] = LOOK[verdict]
  return (
    <div class={`note ${tone}`} role="status" data-verdict={verdict}>
      <span aria-hidden="true">{icon}</span>
      <div>
        <b>{S.verdict[verdict]}</b>
        <div><Foreign class="answer">{answer}</Foreign></div>
        <Latin text={answer} />
        {meaning && <div>{meaning}</div>}
      </div>
    </div>
  )
}
