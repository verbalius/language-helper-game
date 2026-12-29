import type { Item } from '../../content/types.ts'
import { VERBS } from '../../content/verbs.ts'
import { isIrregular } from '../../core/conjugate.ts'
import { S } from '../strings.ts'
import { Example, Pt, Rich, Speak } from './Text.tsx'

const isIrregularVerb = (item: Item) => {
  const verb = item.pos === 'verb' && VERBS.find(v => v.inf === item.pt.split(' ')[0]!.replace(/-se$/, ''))
  return verb ? isIrregular(verb) : false
}

export function ItemCard({ item }: { item: Item }) {
  const [localText, standard] = S.local(item.local?.standard ?? '')
  return (
    <>
      <div class="card">
        <p class="big"><Pt>{item.pt}</Pt></p>
        <p class="meaning">{item.uk}</p>
        {isIrregularVerb(item) && <p class="soft">{S.irregular}</p>}
        <Speak text={item.pt} />
        <Example {...item.example} />
        {item.local && <p class="aside">{localText}<Pt>{standard}</Pt></p>}
        {item.note && <p class="aside"><Rich text={item.note} /></p>}
      </div>
      {item.label && (
        <div class={`note ${item.label === 'friendly' ? 'good' : 'bad'}`} data-label={item.label}>
          <span aria-hidden="true">{item.label === 'friendly' ? '✓' : '!'}</span>
          <div><b>{S.label[item.label]}</b><div>{S.labelHelp[item.label]}</div></div>
        </div>
      )}
    </>
  )
}
