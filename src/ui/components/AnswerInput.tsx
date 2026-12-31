import { useLayoutEffect, useRef, useState } from 'preact/hooks'
import { COURSE } from '../../content/index.ts'
import type { Keyboard } from '../../core/progress.ts'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

const isLetter = (key: string) => /\p{L}/u.test(key)
/** The apostrophe and the hyphen go beside the space bar, which leaves room for a wide delete key. */
const ROWS = COURSE.keyboard.map(row => row.filter(isLetter))
/** The accents of Portuguese are one key more than the letters in a row, and need not make those narrower. */
const COLUMNS = Math.max(...ROWS.slice(-3).map(row => row.length))
const last = ROWS.at(-1)!
/** Room for a wide delete key, as beside the seven letters of an English keyboard. */
const ROOMY = COLUMNS - last.length > 2
const MARKS = COURSE.keyboard.flat().filter(key => !isLetter(key))

type Props = { onSubmit: (text: string) => void; /** For free writing: the button's name, and keys for punctuation. */ send?: string }
export function AnswerInput({ onSubmit, send }: Props) {
  const { progress, update } = useProgress()
  const [text, setText] = useState('')
  // Whoever has a real keyboard sees the game's keys too, for letters it lacks.
  const keyboard = progress.settings.keyboard ?? (navigator.maxTouchPoints > 0 ? undefined : 'app')
  const input = useRef<HTMLInputElement>(null)
  useLayoutEffect(() => {
    // Set as an attribute: as a property, the string 'off' would count as true.
    input.current!.setAttribute('autocorrect', 'off')
    input.current!.focus()
  }, [])
  const choose = (keyboard: Keyboard) => {
    update(p => ({ ...p, settings: { ...p.settings, keyboard } }))
    const el = input.current!
    // Within the press itself, or the phone would not open its keyboard.
    if (keyboard === 'phone') { el.removeAttribute('inputmode'); el.blur() }
    el.focus()
  }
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
    <form class="answer-form" onSubmit={e => { e.preventDefault(); if (text.trim()) onSubmit(text) }}>
      <input
        ref={input} class="field pt" aria-label={S.answerLabel} value={text} onInput={e => setText(e.currentTarget.value)}
        lang={COURSE.lang} autocomplete="off" autocapitalize="off" spellcheck={false} enterkeyhint="done" maxLength={300}
        inputMode={keyboard === 'phone' ? undefined : 'none'} /* the phone's own keyboard stays away; a real one still types */
      />
      <div class="actions">
        <button class="btn" disabled={!text.trim()}>{send ?? S.check}</button>
        {!send && <button type="button" class="btn second" onClick={() => onSubmit('')}>{S.skipAnswer}</button>}
      </div>
      {!keyboard && (
        <div class="keyboard-choice" data-keyboard-choice role="group" aria-label={S.keyboardChoice}>
          <p><b>{S.keyboardChoice}</b></p>
          <button type="button" class="opt" data-keyboard="app" onClick={() => choose('app')}>{S.keyboardApp}<br /><span class="soft">{S.keyboardAppHelp}</span></button>
          <button type="button" class="opt" data-keyboard="phone" onClick={() => choose('phone')}>{S.keyboardPhone}<br /><span class="soft">{S.keyboardPhoneHelp}</span></button>
          <p class="soft">{S.keyboardLater}</p>
        </div>
      )}
      {keyboard === 'app' && <div class={ROOMY ? 'board roomy' : 'board'} data-rows={ROWS.length}>
        {ROWS.map(row => (
          <div class="keys" key={row[0]} style={{ '--columns': Math.max(row.length, COLUMNS) }}>
            {row === last && <i class="side" />}
            {row.map(k => <button type="button" key={k} onClick={() => insert(k)}>{k}</button>)}
            {row === last && (
              <button type="button" class="erase" aria-label={S.erase} onClick={erase}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5H21v14H8.5L2.5 12zM12 9l6 6M18 9l-6 6" /></svg>
              </button>
            )}
          </div>
        ))}
        <div class="keys wide">
          {[...MARKS, ...(send ? [',', '?'] : [])].map(k => <button type="button" key={k} class="mark" onClick={() => insert(k)}>{k}</button>)}
          <button type="button" class="space" aria-label={S.space} onClick={() => insert(' ')}><small aria-hidden="true">{COURSE.id.toUpperCase()}</small></button>
          <button class="enter" aria-label="Enter" disabled={!text.trim()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 13 4 5 8-12" /></svg>
          </button>
        </div>
      </div>}
    </form>
  )
}
