import { useState } from 'preact/hooks'
import { COURSE } from '../../content/index.ts'
import { calendarFile, googleCalendar, isTime, SLOTS } from '../../core/reminder.ts'
import { isAndroid } from '../install.ts'
import { S } from '../strings.ts'

const R = S.reminder
const KEY = 'study-time'
/** Belongs to this device, whose calendar does the reminding. */
const load = () => { try { return localStorage.getItem(KEY) } catch { return null } }
const store = (v: string) => { try { localStorage.setItem(KEY, v) } catch { /* asked again next time */ } }
const short = (time: string) => time.replace(/^0/, '')

/** Asks when to learn and puts it into the calendar. After a block it asks until there is an answer; in the settings, always. */
export function StudyTime({ always }: { always?: boolean }) {
  const [before] = useState(load)
  const [time, setTime] = useState<string>()
  const [custom, setCustom] = useState(isTime(before) ? before : '18:00')
  const [hidden, setHidden] = useState(!always && before !== null)
  if (hidden) return null
  const choose = (t: string) => { store(t); setTime(t) }
  const reminder = { time: time ?? '', title: R.event, link: new URL('./', location.href).href }
  const save = () => {
    const url = URL.createObjectURL(new Blob([calendarFile(reminder, COURSE.database, new Date())], { type: 'text/calendar' }))
    Object.assign(document.createElement('a'), { href: url, download: 'language-helper.ics' }).click()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
  }
  const file = <button type="button" key="file" class={isAndroid() ? 'btn second' : 'btn'} data-calendar onClick={save}>{R.file}</button>
  const google = <a key="google" class={isAndroid() ? 'btn' : 'btn second'} data-google-calendar target="_blank" rel="noopener" href={time && googleCalendar(reminder, new Date())}>{R.google}</a>
  return (
    <section class="study-time" data-study-time>
      <h2>{R.title}</h2>
      {time
        ? (
          <>
            <p role="status">{R.chosen(short(time))}</p>
            {isAndroid() ? [google, file] : [file, google]}
            <button type="button" class="btn quiet" onClick={() => setTime(undefined)}>{R.change}</button>
          </>
        )
        : (
          <>
            <p class="soft">{R.why}</p>
            <div class="slots">
              {SLOTS.map(([from, to]) => {
                const t = `${String(from).padStart(2, '0')}:00`
                return <button type="button" key={from} class="btn second" data-slot={from} aria-pressed={t === before} onClick={() => choose(t)}>{from}–{to}</button>
              })}
            </div>
            <form class="custom-time" onSubmit={e => { e.preventDefault(); if (isTime(custom)) choose(custom) }}>
              <label>{R.custom} <input type="time" required value={custom} onInput={e => setCustom(e.currentTarget.value)} /></label>
              <button class="btn second">{R.choose}</button>
            </form>
            {!always && <button type="button" class="btn quiet" data-no-reminder onClick={() => { store('never'); setHidden(true) }}>{R.never}</button>}
          </>
        )}
    </section>
  )
}
