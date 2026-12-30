import type { ComponentChildren } from 'preact'
import { COURSE } from '../../content/index.ts'
import { S } from '../strings.ts'

type App = { id: typeof COURSE.id; name: string; lang: string; port: number; for: string; offer: string; help: string; flag: ComponentChildren }
/** Drawn here because Windows shows flag emoji as letters. */
const APPS: App[] = [
  {
    id: 'pt', name: 'Português', lang: 'pt-PT', port: 5173, for: 'uk', offer: 'Португальська', help: 'Пояснення українською',
    flag: <><path fill="#d8232a" d="M0 0h30v20H0z" /><path fill="#0b6b3a" d="M0 0h12v20H0z" /><circle cx="12" cy="10" r="4.6" fill="#f6d32d" /><path fill="#d8232a" d="M9.2 7h5.6v3.6a2.8 2.8 0 0 1-5.6 0z" /><path fill="#fff" d="M10.6 8.3h2.8v2.2a1.4 1.4 0 0 1-2.8 0z" /></>,
  },
  {
    id: 'uk', name: 'Українська', lang: 'uk', port: 5189, for: 'pt-PT', offer: 'Ucraniano', help: 'Explicado em português',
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

/** For the first visit, when nobody knows yet which language the visitor reads: each choice speaks to its own learners. */
export function LanguageChoice({ path }: { path: string }) {
  return (
    <>
      <h1><span lang="uk">Яку мову вивчаємо?</span><br /><span lang="pt-PT">Que língua vai aprender?</span></h1>
      <nav class="actions">
        {APPS.map(app => (
          <a key={app.id} class="course" href={address(app, path)} data-course={app.id}>
            <Flag app={app} />
            <span lang={app.for}><b>{app.offer}</b><br /><span class="soft">{app.help}</span></span>
          </a>
        ))}
      </nav>
    </>
  )
}
