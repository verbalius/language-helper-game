import { useState } from 'preact/hooks'
import { BLOCKS } from '../../content/index.ts'
import { VERBS } from '../../content/verbs.ts'
import type { Verb } from '../../core/conjugate.ts'
import { visibleTenses } from '../../core/path.ts'
import { searchVerbs } from '../../core/verbs.ts'
import { Page } from '../components/Page.tsx'
import { Pt } from '../components/Text.tsx'
import { VerbTable } from '../components/VerbTable.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

export function Verbs() {
  const { progress } = useProgress()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set())
  const tenses = visibleTenses(progress, BLOCKS)
  const found = searchVerbs(query, VERBS)
  const toggle = (v: Verb, isOpen: boolean) => {
    const next = new Set(open)
    if (isOpen) next.add(v.inf)
    else next.delete(v.inf)
    setOpen(next)
  }
  return (
    <Page title={S.verbs}>
      <input class="search" type="search" placeholder={S.verbSearch} aria-label={S.verbSearch} value={query}
        autocapitalize="off" spellcheck={false} onInput={e => setQuery(e.currentTarget.value)} />
      <p class="soft">{S.verbLegend}</p>
      {found.length === 0 && <p>{S.verbNone}</p>}
      <div class="verbs">
        {found.map(v => (
          <details key={v.inf} open={open.has(v.inf)} onToggle={e => toggle(v, e.currentTarget.open)}>
            <summary><Pt>{v.inf}</Pt> <span class="soft">{v.uk}</span></summary>
            {open.has(v.inf) && (
              <div>
                {tenses.map(t => (
                  <section key={t}>
                    <h2><a href={`#/block/${BLOCKS.find(b => b.grammar.tense === t)!.id}/grammar`}>{S.tenses[t]}</a></h2>
                    <VerbTable verb={v} tense={t} />
                  </section>
                ))}
              </div>
            )}
          </details>
        ))}
      </div>
    </Page>
  )
}
