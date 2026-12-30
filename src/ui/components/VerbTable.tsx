import type { VerbRow } from '../../content/course.ts'
import { Foreign } from './Text.tsx'

export const VerbTable = ({ rows }: { rows: VerbRow[] }) => (
  <table class="verb">
    <tbody>
      {rows.map(({ person, form, irregular }) => (
        <tr key={person}>
          <th scope="row"><Foreign>{person}</Foreign></th>
          <td><Foreign class={irregular ? 'irregular' : ''}>{form}</Foreign></td>
        </tr>
      ))}
    </tbody>
  </table>
)
