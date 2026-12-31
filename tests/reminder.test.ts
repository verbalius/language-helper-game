import { expect, test } from 'vitest'
import { calendarFile, googleCalendar, isTime } from '../src/core/reminder.ts'

const r = { time: '09:00', title: 'Час для мови, 10 хвилин; дуже довга назва, щоб рядок довелося перенести', link: 'https://example.com/en/' }
const now = new Date(2026, 11, 31, 22, 15)

test('the calendar file is a daily event with an alarm, from tomorrow', () => {
  const file = calendarFile(r, 'learn-pt', now)
  for (const line of ['DTSTART:20270101T090000', 'DTEND:20270101T091500', 'RRULE:FREQ=DAILY', 'TRIGGER:PT0M', 'UID:learn-pt@language-helper']) expect(file.split('\r\n')).toContain(line)
  expect(file.split('\r\n').every(l => new TextEncoder().encode(l).length <= 75)).toBe(true)
  expect(file.replaceAll('\r\n ', '')).toContain('SUMMARY:Час для мови\\, 10 хвилин\\; дуже довга назва\\, щоб рядок довелося перенести')
})
test('the Google Calendar link says the same', () => {
  const q = new URL(googleCalendar({ ...r, time: '18:30' }, now)).searchParams
  expect([q.get('dates'), q.get('recur'), q.get('text')]).toEqual(['20270101T183000/20270101T184500', 'RRULE:FREQ=DAILY', r.title])
})
test('only real times are accepted', () => {
  expect(['09:00', '23:59'].every(isTime)).toBe(true)
  expect(['24:00', '9:00', '', 'never', null].some(isTime)).toBe(false)
})
