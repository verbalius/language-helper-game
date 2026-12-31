import type { ComponentChildren } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { onSound, phaseOf } from '../../speech/playing.ts'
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
function usePhase(of: string) {
  const [phase, setPhase] = useState(() => phaseOf(of))
  useEffect(() => {
    const look = () => setPhase(phaseOf(of))
    look()
    return onSound(look)
  }, [of])
  return phase
}
/** Shows that pressing plays the sound `of` that name, that it is loading, and that it plays. */
export function Speaker({ of }: { of: string }) {
  const phase = usePhase(of)
  if (phase === 'loading') return <svg class="speaker loading" data-sound="loading" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="38 19" /></svg>
  return (
  <svg class={`speaker ${phase ?? ''}`} data-sound={phase} viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" /><path class="waves" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.2a8.2 8.2 0 0 1 0 11.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
  )
}
export const Speak = ({ text }: { text: string }) => (
  <button type="button" class="speak" onClick={() => speak(text)}><Speaker of={text} />{S.listenAgain}</button>
)
/** An example sentence that can be tapped to hear it. */
export const Example = ({ text, meaning }: { text: string; meaning: string }) => (
  <div class="example">
    <button type="button" aria-label={`${S.listenAgain}: ${text}`} onClick={() => speak(text)}><Speaker of={text} /><Foreign>{text}</Foreign></button>
    <Latin text={text} />
    <p class="soft">{meaning}</p>
  </div>
)
