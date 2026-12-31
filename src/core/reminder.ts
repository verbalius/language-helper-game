/** The hours people most often have free, as the start and end of a slot. */
export const SLOTS = [[9, 10], [12, 13], [16, 17], [19, 20]] as const
const MINUTES = 15

export type Reminder = { /** "09:30" */ time: string; title: string; link: string }
const pad = (n: number) => String(n).padStart(2, '0')
/** Local time without a zone: the reminder comes at the same hour wherever the learner is. */
const stamp = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`
export const isTime = (v: unknown): v is string => typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v)

/** The first time is tomorrow: today's learning is done. */
function firstOf({ time }: Reminder, now: Date) {
  const [h, m] = time.split(':').map(Number) as [number, number]
  const at = (plus: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, h, m + plus)
  return { start: stamp(at(0)), end: stamp(at(MINUTES)) }
}

const escaped = (s: string) => s.replace(/[\\;,]/g, c => `\\${c}`).replace(/\n/g, '\\n')
/** Lines of a calendar file hold at most 75 bytes; longer ones go on after a space. */
function folded(line: string) {
  const encoder = new TextEncoder()
  let [out, size] = ['', 0]
  for (const c of line) {
    const bytes = encoder.encode(c).length
    if (size + bytes > 73) { out += '\r\n '; size = 1 }
    out += c
    size += bytes
  }
  return out
}

/** A daily event with an alarm, which every phone's and computer's calendar understands. */
export function calendarFile(r: Reminder, id: string, now: Date): string {
  const { start, end } = firstOf(r, now)
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Language Helper//Reminder//EN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    // The same id every time, so that another hour replaces the first instead of adding to it.
    `UID:${id}@language-helper`, `SEQUENCE:${Math.floor(now.getTime() / 1000 % 1e9)}`,
    `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART:${start}`, `DTEND:${end}`, 'RRULE:FREQ=DAILY',
    `SUMMARY:${escaped(r.title)}`, `DESCRIPTION:${escaped(r.link)}`, `URL:${r.link}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${escaped(r.title)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', '',
  ].map(folded).join('\r\n')
}

export function googleCalendar(r: Reminder, now: Date): string {
  const { start, end } = firstOf(r, now)
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: r.title, details: r.link, dates: `${start}/${end}`, recur: 'RRULE:FREQ=DAILY' })}`
}
