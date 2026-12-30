import type { Item } from '../../content/types.ts'
import { verbOf } from '../../content/index.ts'
import { S } from '../strings.ts'
import { Example, Foreign, Latin, Rich, Speak } from './Text.tsx'

export function ItemCard({ item }: { item: Item }) {
  const [localText, standard] = S.local(item.local?.standard ?? '')
  return (
    <>
      <div class="card">
        <p class="big"><Foreign>{item.text}</Foreign></p>
        <Latin text={item.text} />
        <p class="meaning">{item.meaning}</p>
        {verbOf(item)?.irregular && <p class="soft">{S.irregular}</p>}
        <Speak text={item.text} />
        <Example {...item.example} />
        {item.local && <p class="aside">{localText}<Foreign>{standard}</Foreign></p>}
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
