import type { Verb } from '../../core/conjugate.ts'
import { conjugate, type Tense } from '../../core/conjugate.ts'
import { S } from '../strings.ts'
import { Pt } from './Text.tsx'

export function VerbTable({ verb, tense }: { verb: Verb; tense: Tense }) {
  return (
    <table class="verb">
      <tbody>
        {conjugate(verb, tense).map(({ form, irregular }, i) => (
          <tr key={i}>
            <th scope="row"><Pt>{S.persons[i]}</Pt></th>
            <td><Pt class={irregular ? 'irregular' : ''}>{form}</Pt></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
