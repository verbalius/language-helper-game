import type { ComponentChildren } from 'preact'
import { useState } from 'preact/hooks'
import { COURSE } from '../../content/index.ts'
import type { Native } from '../../content/native.ts'
import { courseOf } from '../../storage/backup.ts'
import { chosenText, handOver, useRestore } from '../restore.ts'
import { go } from '../state.ts'
import { S } from '../strings.ts'

type Words = { speak: string; learn: string; back: string; restore: string; notBackup: string; donate?: string; names: Record<Native, string> }
type Language = {
  id: Native
  lang: string
  /** Of its app, while developing. */
  port: number
  flag: ComponentChildren
  /** The start screen for those who speak it. */
  words: Words
}
/** Flags are drawn here because Windows shows flag emoji as letters. */
const LANGUAGES: Language[] = [
  {
    id: 'uk', lang: 'uk', port: 5189,
    flag: <><path fill="#0f5fb8" d="M0 0h30v10H0z" /><path fill="#ffd500" d="M0 10h30v10H0z" /></>,
    words: {
      speak: 'Яка ваша рідна мова?', learn: 'Яку мову хочете вивчати?', back: 'Змінити рідну мову',
      restore: 'Відновити з резервної копії', notBackup: 'Це не копія прогресу, або вона з новішої версії.', donate: 'Подарувати голос',
      names: { uk: 'Українська', pt: 'Португальська', en: 'Англійська' },
    },
  },
  {
    id: 'pt', lang: 'pt-PT', port: 5173,
    flag: <><path fill="#d8232a" d="M0 0h30v20H0z" /><path fill="#0b6b3a" d="M0 0h12v20H0z" /><circle cx="12" cy="10" r="4.6" fill="#f6d32d" /><path fill="#d8232a" d="M9.2 7h5.6v3.6a2.8 2.8 0 0 1-5.6 0z" /><path fill="#fff" d="M10.6 8.3h2.8v2.2a1.4 1.4 0 0 1-2.8 0z" /></>,
    words: {
      speak: 'Qual é a sua língua materna?', learn: 'Que língua quer aprender?', back: 'Mudar a língua materna',
      restore: 'Restaurar cópia de segurança', notBackup: 'Não é uma cópia do progresso, ou é de uma versão mais recente.', donate: 'Doar a sua voz',
      names: { uk: 'Ucraniano', pt: 'Português', en: 'Inglês' },
    },
  },
  {
    id: 'en', lang: 'en-GB', port: 5187,
    flag: <><path fill="#1b2f7a" d="M0 0h30v20H0z" /><path stroke="#fff" stroke-width="4" d="m0 0 30 20M30 0 0 20" /><path stroke="#cf142b" stroke-width="1.6" d="m0 0 30 20M30 0 0 20" /><path stroke="#fff" stroke-width="6.6" d="M15 0v20M0 10h30" /><path stroke="#cf142b" stroke-width="4" d="M15 0v20M0 10h30" /></>,
    words: {
      speak: 'What’s your native language?', learn: 'What language do you want to learn?', back: 'Change my native language',
      restore: 'Restore from backup', notBackup: 'This isn’t a copy of your progress, or it’s from a newer version.',
      names: { uk: 'Ukrainian', pt: 'Portuguese', en: 'English' },
    },
  },
]
const find = (id: Native) => LANGUAGES.find(l => l.id === id)!
/** The Portuguese app is at the root and the others are in folders of it. While developing, each has its own port. */
const address = (course: Native, native: Native, path = '#/welcome/start') => {
  const root = COURSE.id === 'pt' ? '' : '../'
  const app = import.meta.env.DEV ? `http://${location.hostname}:${find(course).port}/` : course === COURSE.id ? './' : course === 'pt' ? root : `${root}${course}/`
  return `${app}?native=${native}${path}`
}
/** The page about privacy and the one for donating a voice are both in the Portuguese app's folder. */
export const sharedPage = (name: string, native: Native = COURSE.native) => `${COURSE.id === 'pt' ? '' : '../'}${name}.html#${native}`

const Flag = ({ of }: { of: Native }) => <svg viewBox="0 0 30 20" aria-hidden="true">{find(of).flag}</svg>

/** The two languages that a speaker of this one can learn. */
export function LanguageSwitch() {
  const { words } = find(COURSE.native)
  return (
    <>
      <nav class="languages" aria-label={S.languages}>
        {LANGUAGES.filter(l => l.id !== COURSE.native).map(l => (
          <a key={l.id} href={address(l.id, COURSE.native)} aria-current={l.id === COURSE.id ? 'page' : undefined}><Flag of={l.id} />{words.names[l.id]}</a>
        ))}
      </nav>
      <a class="btn second" href="#/welcome">{S.nativeLanguage}</a>
    </>
  )
}

/** Of the three languages, the one the browser prefers. */
const preferred = (): Native => {
  for (const l of navigator.languages) {
    const known = LANGUAGES.find(({ id }) => l.toLowerCase().split('-')[0] === id)
    if (known) return known.id
  }
  return COURSE.native
}

/** For the first visit: first the visitor's own language, in which the rest is then asked. */
export function LanguageChoice() {
  const { restore } = useRestore()
  const [failed, setFailed] = useState(false)
  const [native, setNative] = useState<Native>()
  const { id, lang, words } = find(native ?? preferred())
  const load = async (input: HTMLInputElement) => {
    const text = await chosenText(input)
    if (text === undefined) return
    const result = restore(text)
    if (result === 'done') return go('/')
    const course = courseOf(text)
    if (result !== 'other' || !LANGUAGES.some(l => l.id === course)) return setFailed(true)
    handOver(text)
    location.href = address(course as Native, id, '#/welcome/restore')
  }
  return (
    <div class="actions" lang={lang}>
      <h1 class="center" aria-live="polite">{native ? words.learn : words.speak}</h1>
      <div class="flags">
        {native
          ? LANGUAGES.filter(l => l.id !== native).map(l => <a key={l.id} class="btn second" data-course={l.id} href={address(l.id, native)}><Flag of={l.id} />{words.names[l.id]}</a>)
          : LANGUAGES.map(l => <button key={l.id} type="button" class="btn second" data-native={l.id} lang={l.lang} onClick={() => setNative(l.id)}><Flag of={l.id} />{l.words.names[l.id]}</button>)}
      </div>
      {native && <button type="button" class="btn quiet" data-back onClick={() => setNative(undefined)}>{words.back}</button>}
      <div class="start-extras">
        <label>
          <input class="hidden-file" type="file" accept="application/json,.json" onChange={e => void load(e.currentTarget)} />
          <span class="btn second">{words.restore}</span>
        </label>
        {failed && <p class="note bad" role="alert">{words.notBackup}</p>}
        {words.donate && <a class="btn second" href={sharedPage('donate-voice', id)}>{words.donate}</a>}
      </div>
    </div>
  )
}
