import type { ComponentChildren } from 'preact'
import { useState } from 'preact/hooks'
import { COURSE } from '../../content/index.ts'
import { chosenText, handOver, useRestore } from '../restore.ts'
import { go } from '../state.ts'
import { S } from '../strings.ts'

type App = { id: typeof COURSE.id; name: string; lang: string; port: number; for: string; offer: string; turn: string; start: string; restore: string; notBackup: string; donate: string; flag: ComponentChildren }
/** Drawn here because Windows shows flag emoji as letters. */
const APPS: App[] = [
  {
    id: 'pt', name: 'Português', lang: 'pt-PT', port: 5173, for: 'uk', offer: 'Вивчаю португальську', turn: 'Змінити напрямок', start: 'Почати',
    restore: 'Відновити з копії', notBackup: 'Це не копія прогресу, або вона з новішої версії.', donate: 'Подарувати голос',
    flag: <><path fill="#d8232a" d="M0 0h30v20H0z" /><path fill="#0b6b3a" d="M0 0h12v20H0z" /><circle cx="12" cy="10" r="4.6" fill="#f6d32d" /><path fill="#d8232a" d="M9.2 7h5.6v3.6a2.8 2.8 0 0 1-5.6 0z" /><path fill="#fff" d="M10.6 8.3h2.8v2.2a1.4 1.4 0 0 1-2.8 0z" /></>,
  },
  {
    id: 'uk', name: 'Українська', lang: 'uk', port: 5189, for: 'pt-PT', offer: 'Aprendo ucraniano', turn: 'Mudar de direção', start: 'Começar',
    restore: 'Recuperar uma cópia', notBackup: 'Não é uma cópia do progresso, ou é de uma versão mais recente.', donate: 'Doar a sua voz',
    flag: <><path fill="#0f5fb8" d="M0 0h30v10H0z" /><path fill="#ffd500" d="M0 10h30v10H0z" /></>,
  },
]
/** The Ukrainian app lives in a folder of the Portuguese one. While developing, each has its own port. */
const address = ({ id, port }: App, path = '#/') =>
  (id === COURSE.id ? '' : import.meta.env.DEV ? `http://${location.hostname}:${port}/` : id === 'uk' ? 'uk/' : '../') + path

const Flag = ({ app }: { app: App }) => <svg viewBox="0 0 30 20" aria-hidden="true">{app.flag}</svg>

/** Each language is named in itself, so that whoever needs it can read it. */
export function LanguageSwitch() {
  return (
    <nav class="languages" aria-label={S.languages}>
      {APPS.map(app => (
        <a key={app.id} href={address(app)} lang={app.lang} aria-current={app.id === COURSE.id ? 'page' : undefined}><Flag app={app} />{app.name}</a>
      ))}
    </nav>
  )
}

const [PORTUGUESE, UKRAINIAN] = APPS as [App, App]
/** Of the two languages, which one the browser prefers. */
const readsPortuguese = () => navigator.languages.find(l => /^(pt|uk)\b/.test(l))?.startsWith('pt') ?? false

/** For the first visit. The arrow points from the language the visitor speaks to the one to learn, and the words are in the first. */
export function LanguageChoice({ path }: { path: string }) {
  const { restore } = useRestore()
  const [failed, setFailed] = useState(false)
  const [chosen, setChosen] = useState(COURSE.id === 'uk' || readsPortuguese() ? UKRAINIAN : PORTUGUESE)
  const load = async (input: HTMLInputElement) => {
    const text = await chosenText(input)
    if (text === undefined) return
    const result = restore(text)
    if (result === 'done') return go('/')
    if (result !== 'other') return setFailed(true)
    handOver(text)
    location.href = address(APPS.find(app => app.id !== COURSE.id)!, '#/welcome/restore')
  }
  return (
    <>
      <div class="direction">
        <Flag app={PORTUGUESE} />
        <button type="button" class="btn second" data-direction={chosen.id} lang={chosen.for} aria-label={`${chosen.offer}. ${chosen.turn}`} onClick={() => setChosen(APPS.find(app => app !== chosen)!)}>
          <svg class="arrow" viewBox="0 0 48 24" aria-hidden="true"><path d="M4 12h38M33 3l9 9-9 9" /></svg>
        </button>
        <Flag app={UKRAINIAN} />
        <span>PT</span><span /><span>UA</span>
      </div>
      <h1 class="center" lang={chosen.for} aria-live="polite">{chosen.offer}</h1>
      <a class="btn" lang={chosen.for} href={address(chosen, path)} data-course={chosen.id}>{chosen.start}</a>
      <div class="actions start-extras" lang={chosen.for}>
        <label>
          <input class="hidden-file" type="file" accept="application/json,.json" onChange={e => void load(e.currentTarget)} />
          <span class="btn second">{chosen.restore}</span>
        </label>
        {failed && <p class="note bad" role="alert">{chosen.notBackup}</p>}
        <a class="btn second" href={`${COURSE.id === 'pt' ? '' : '../'}donate-voice.html#${chosen === UKRAINIAN ? 'pt' : 'uk'}`}>{chosen.donate}</a>
      </div>
    </>
  )
}
