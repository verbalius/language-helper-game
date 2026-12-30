import type { ComponentChildren } from 'preact'
import { speak } from '../../speech/speak.ts'
import { COURSE } from '../../content/index.ts'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

export const Foreign = ({ children, class: c = '' }: { children: ComponentChildren; class?: string }) => (
  <span class={`pt ${c}`} lang={COURSE.lang}>{children}</span>
)
/** How the text is read, for those still learning the alphabet. */
export function Latin({ text }: { text: string }) {
  const { progress } = useProgress()
  if (!COURSE.script || progress.settings.latinHidden) return null
  return <span class="latin">{COURSE.script.latin(text)}</span>
}
/** Text where *asterisks* mark the language taught. */
export const Rich = ({ text }: { text: string }) => (
  <>{text.split('*').map((part, i) => (i % 2 ? <Foreign key={i}>{part}</Foreign> : part))}</>
)
export const Speak = ({ text }: { text: string }) => (
  <button type="button" class="speak" onClick={() => speak(text)}>{S.listenAgain}</button>
)
/** An example sentence that can be tapped to hear it. */
export const Example = ({ text, meaning }: { text: string; meaning: string }) => (
  <div class="example">
    <button type="button" aria-label={`${S.listenAgain}: ${text}`} onClick={() => speak(text)}><Foreign>{text}</Foreign></button>
    <Latin text={text} />
    <p class="soft">{meaning}</p>
  </div>
)
