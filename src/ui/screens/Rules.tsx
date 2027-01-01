import { useState } from 'preact/hooks'
import { BLOCKS, EXTRAS } from '../../content/index.ts'
import type { Grammar } from '../../content/types.ts'
import { blockStatus, extraOpen } from '../../core/path.ts'
import { Page } from '../components/Page.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'
import { Explanation } from './Grammar.tsx'

/** Everything the course explains, to look things up. Reading ahead is fine; the exercises open with their block. */
export function Rules() {
  const { progress } = useProgress()
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set())
  const rules = BLOCKS.flatMap(b => [
    { id: String(b.id), level: b.level, lesson: b.grammar as Grammar, href: blockStatus(progress, b.id) !== 'locked' && `#/block/${b.id}/grammar` },
    ...EXTRAS.filter(x => x.after === b.id).map(x => ({ id: x.id, level: b.level, lesson: x as Grammar, href: extraOpen(progress, x) && `#/forms/${x.id}` })),
  ])
  const all = open.size === rules.length
  const toggle = (id: string, isOpen: boolean) => setOpen(was => {
    if (was.has(id) === isOpen) return was
    const next = new Set(was)
    if (isOpen) next.add(id)
    else next.delete(id)
    return next
  })
  return (
    <Page title={S.rules.title}>
      <p>{S.rules.intro}</p>
      <button class="link" onClick={() => setOpen(new Set(all ? [] : rules.map(r => r.id)))}>{all ? S.rules.closeAll : S.rules.openAll}</button>
      {S.levels.map((name, i) => (
        <section key={name} class="rules">
          <h2>{name}</h2>
          <div class="verbs">
            {rules.filter(r => r.level === i + 1).map(({ id, lesson, href }) => (
              <details key={id} data-rule={id} open={open.has(id)} onToggle={e => toggle(id, e.currentTarget.open)}>
                <summary><strong>{lesson.title}</strong></summary>
                {open.has(id) && (
                  <div>
                    <Explanation lesson={lesson} />
                    {href && <p><a href={href}>{S.rules.practise}</a></p>}
                  </div>
                )}
              </details>
            ))}
          </div>
        </section>
      ))}
    </Page>
  )
}
