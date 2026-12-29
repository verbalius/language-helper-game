import type { ComponentChildren } from 'preact'
import { speak } from '../../speech/speak.ts'
import { S } from '../strings.ts'

export const Pt = ({ children, class: c = '' }: { children: ComponentChildren; class?: string }) => (
  <span class={`pt ${c}`} lang="pt-PT">{children}</span>
)
/** Text where *asterisks* mark Portuguese. */
export const Rich = ({ text }: { text: string }) => (
  <>{text.split('*').map((part, i) => (i % 2 ? <Pt key={i}>{part}</Pt> : part))}</>
)
export const Speak = ({ text }: { text: string }) => (
  <button type="button" class="speak" onClick={() => speak(text)}>{S.listenAgain}</button>
)
/** An example sentence that can be tapped to hear it. */
export const Example = ({ pt, uk }: { pt: string; uk: string }) => (
  <div class="example">
    <button type="button" aria-label={`${S.listenAgain}: ${pt}`} onClick={() => speak(pt)}><Pt>{pt}</Pt></button>
    <p class="soft">{uk}</p>
  </div>
)
