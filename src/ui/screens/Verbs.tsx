import { useState } from 'preact/hooks'
import { BLOCKS, EXTRAS, VERBS } from '../../content/index.ts'
import type { VerbInfo } from '../../content/course.ts'
import { visibleTenses } from '../../core/path.ts'
import { searchVerbs } from '../../core/verbs.ts'
import { Page } from '../components/Page.tsx'
import { Foreign } from '../components/Text.tsx'
import { VerbTable } from '../components/VerbTable.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

/** Where a tense is explained. */
const lessonOf = (tense: string) => {
  const block = BLOCKS.find(b => b.grammar.tense === tense)
  return block ? `#/block/${block.id}/grammar` : `#/forms/${EXTRAS.find(x => x.tense === tense)!.id}`
}

export function Verbs() {
  const { progress } = useProgress()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set())
  const tenses = visibleTenses(progress, BLOCKS, EXTRAS)
  const found = searchVerbs(query, VERBS)
  const toggle = (v: VerbInfo, isOpen: boolean) => {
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
      <p><a class="link" href="#/forms/train">{S.forms.train}</a></p>
      {found.length === 0 && <p>{S.verbNone}</p>}
      <div class="verbs">
        {found.map(v => (
          <details key={v.inf} open={open.has(v.inf)} onToggle={e => toggle(v, e.currentTarget.open)}>
            <summary><Foreign>{v.inf}</Foreign> <span class="soft">{v.meaning}</span></summary>
            {open.has(v.inf) && (
              <div>
                {tenses.filter(t => v.table(t).length > 0).map(t => (
                  <section key={t}>
                    <h2><a href={lessonOf(t)}>{S.tenses[t]}</a></h2>
                    <VerbTable rows={v.table(t)} />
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
