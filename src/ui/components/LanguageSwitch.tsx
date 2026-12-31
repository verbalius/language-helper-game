import type { ComponentChildren } from 'preact'
import { COURSE } from '../../content/index.ts'
import type { Native } from '../../content/native.ts'
import { WORDS } from '../start-words.ts'
import { S } from '../strings.ts'

type Language = {
  id: Native
  lang: string
  /** Of its app, while developing. */
  port: number
  flag: ComponentChildren
}
/** Flags are drawn here because Windows shows flag emoji as letters. */
export const LANGUAGES: Language[] = [
  {
    id: 'uk', lang: 'uk', port: 5189,
    flag: <><path fill="#0f5fb8" d="M0 0h30v10H0z" /><path fill="#ffd500" d="M0 10h30v10H0z" /></>,
  },
  {
    id: 'pt', lang: 'pt-PT', port: 5173,
    flag: <><path fill="#d8232a" d="M0 0h30v20H0z" /><path fill="#0b6b3a" d="M0 0h12v20H0z" /><circle cx="12" cy="10" r="4.6" fill="#f6d32d" /><path fill="#d8232a" d="M9.2 7h5.6v3.6a2.8 2.8 0 0 1-5.6 0z" /><path fill="#fff" d="M10.6 8.3h2.8v2.2a1.4 1.4 0 0 1-2.8 0z" /></>,
  },
  {
    id: 'en', lang: 'en-GB', port: 5187,
    flag: <><path fill="#1b2f7a" d="M0 0h30v20H0z" /><path stroke="#fff" stroke-width="4" d="m0 0 30 20M30 0 0 20" /><path stroke="#cf142b" stroke-width="1.6" d="m0 0 30 20M30 0 0 20" /><path stroke="#fff" stroke-width="6.6" d="M15 0v20M0 10h30" /><path stroke="#cf142b" stroke-width="4" d="M15 0v20M0 10h30" /></>,
  },
]
export const find = (id: Native) => LANGUAGES.find(l => l.id === id)!
/** The Portuguese app is at the root and the others are in folders of it. While developing, each has its own port. */
export const address = (course: Native, native: Native, path = '#/welcome/start') => {
  const root = COURSE.id === 'pt' ? '' : '../'
  const app = import.meta.env.DEV ? `http://${location.hostname}:${find(course).port}/` : course === COURSE.id ? './' : course === 'pt' ? root : `${root}${course}/`
  return `${app}?native=${native}${path}`
}
/** The page about privacy and the one for donating a voice are both in the Portuguese app's folder. */
export const sharedPage = (name: string, native: Native = COURSE.native) => `${COURSE.id === 'pt' ? '' : '../'}${name}.html#${native}`

export const Flag = ({ of }: { of: Native }) => <svg viewBox="0 0 30 20" aria-hidden="true">{find(of).flag}</svg>

/** The two languages that a speaker of this one can learn. */
export function LanguageSwitch() {
  const { names } = WORDS[COURSE.native]
  return (
    <>
      <nav class="languages" aria-label={S.languages}>
        {LANGUAGES.filter(l => l.id !== COURSE.native).map(l => (
          <a key={l.id} href={address(l.id, COURSE.native)} aria-current={l.id === COURSE.id ? 'page' : undefined}><Flag of={l.id} />{names[l.id]}</a>
        ))}
      </nav>
      <a class="btn second" href="#/welcome/native">{S.nativeLanguage}</a>
    </>
  )
}

/** Of the three languages, the one the browser prefers. */
export const preferred = (): Native => {
  for (const l of navigator.languages) {
    const known = LANGUAGES.find(({ id }) => l.toLowerCase().split('-')[0] === id)
    if (known) return known.id
  }
  return COURSE.native
}

export const isLanguage = (v: unknown): v is Native => LANGUAGES.some(l => l.id === v)
/** The learner's own language when a saved course is opened: the one saved with it, or the likeliest that the course is offered in. */
export const nativeFor = (course: Native, saved?: Native): Native => {
  const known = [saved, COURSE.id === course ? COURSE.native : undefined, preferred(), COURSE.native, ...LANGUAGES.map(l => l.id)]
  return known.find(l => l !== undefined && l !== course)!
}
