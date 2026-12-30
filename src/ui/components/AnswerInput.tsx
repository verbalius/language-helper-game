import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import { COURSE } from '../../content/index.ts'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

export function AnswerInput({ onSubmit }: { onSubmit: (text: string) => void }) {
  const { progress, update } = useProgress()
  const [text, setText] = useState('')
  const input = useRef<HTMLInputElement>(null)
  // Only a language with its own script brings a whole keyboard; the others just add a few letters.
  const script = COURSE.script?.strings
  const own = Boolean(progress.settings.ownKeyboard)
  const rows = script && own ? [] : COURSE.keyboard
  useLayoutEffect(() => {
    // Set as an attribute: as a property, the string 'off' would count as true.
    input.current!.setAttribute('autocorrect', 'off')
    input.current!.focus()
  }, [own])
  const edit = (change: (el: HTMLInputElement, start: number, end: number) => void) => {
    const el = input.current!
    const start = el.selectionStart ?? text.length
    change(el, start, el.selectionEnd ?? start)
    setText(el.value)
    el.focus()
  }
  const insert = (key: string) => edit((el, start, end) => el.setRangeText(key, start, end, 'end'))
  const erase = () => edit((el, start, end) => el.setRangeText('', start === end ? Math.max(0, start - 1) : start, end, 'end'))
  return (
    <form onSubmit={e => { e.preventDefault(); if (text.trim()) onSubmit(text) }}>
      <input
        ref={input} class="field pt" aria-label={S.answerLabel} value={text} onInput={e => setText(e.currentTarget.value)}
        lang={COURSE.lang} autocomplete="off" autocapitalize="off" spellcheck={false} enterkeyhint="done"
        inputMode={script && !own ? 'none' : undefined}
      />
      <div class={script ? 'board' : undefined}>
        {rows.map(row => (
          <div class="keys" key={row[0]} style={script && { gridTemplateColumns: `repeat(${row.length}, 1fr)` }}>
            {row.map(k => <button type="button" key={k} class="pt" onClick={() => insert(k)}>{k}</button>)}
          </div>
        ))}
        {script && !own && (
          <div class="keys wide">
            <button type="button" onClick={() => insert(' ')}>{script.space}</button>
            <button type="button" onClick={erase}>{script.erase}</button>
          </div>
        )}
      </div>
      {script && (
        <button type="button" class="link" onClick={() => update(p => ({ ...p, settings: { ...p.settings, ownKeyboard: !own } }))}>
          {own ? script.appKeyboard : script.ownKeyboard}
        </button>
      )}
      <div class="actions">
        <button class="btn" disabled={!text.trim()}>{S.check}</button>
        <button type="button" class="btn second" onClick={() => onSubmit('')}>{S.skipAnswer}</button>
      </div>
    </form>
  )
}
