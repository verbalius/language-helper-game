import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import { S } from '../strings.ts'

const KEYS = [...'áàâãçéêíóôõú']

export function AnswerInput({ onSubmit }: { onSubmit: (text: string) => void }) {
  const [text, setText] = useState('')
  const input = useRef<HTMLInputElement>(null)
  useLayoutEffect(() => {
    // Set as an attribute: as a property, the string 'off' would count as true.
    input.current!.setAttribute('autocorrect', 'off')
    input.current!.focus()
  }, [])
  const insert = (key: string) => {
    const el = input.current!
    const start = el.selectionStart ?? text.length
    const end = el.selectionEnd ?? start
    el.setRangeText(key, start, end, 'end')
    setText(el.value)
    el.focus()
  }
  return (
    <form onSubmit={e => { e.preventDefault(); if (text.trim()) onSubmit(text) }}>
      <input
        ref={input} class="field pt" aria-label={S.answerLabel} value={text} onInput={e => setText(e.currentTarget.value)}
        lang="pt-PT" autocomplete="off" autocapitalize="off" spellcheck={false} enterkeyhint="done"
      />
      <div class="keys">
        {KEYS.map(k => <button type="button" key={k} class="pt" onClick={() => insert(k)}>{k}</button>)}
      </div>
      <div class="actions">
        <button class="btn" disabled={!text.trim()}>{S.check}</button>
        <button type="button" class="btn second" onClick={() => onSubmit('')}>{S.skipAnswer}</button>
      </div>
    </form>
  )
}
