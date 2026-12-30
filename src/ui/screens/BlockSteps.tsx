import type { Block } from '../../content/types.ts'
import { STEPS } from '../../core/progress.ts'
import { Page } from '../components/Page.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

export function BlockSteps({ block }: { block: Block }) {
  const { progress } = useProgress()
  const done = progress.blocks[block.id]?.stepsDone ?? []
  return (
    <Page title={block.title}>
      <ol class="steps">
        {STEPS.map(s => (
          <li key={s}><a href={`#/block/${block.id}/${s}`}><span>{S.steps[s]}</span>{done.includes(s) && <span class="soft">✓ {S.stepDone}</span>}</a></li>
        ))}
      </ol>
      <a class="btn second" href={`#/block/${block.id}/ai`}>{S.ai.talk}</a>
      {!done.includes('conversation') && <p class="soft">{S.skipByTalk}</p>}
    </Page>
  )
}
