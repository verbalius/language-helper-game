import type { ComponentChildren } from 'preact'
import { COURSE } from '../../content/index.ts'
import { S } from '../strings.ts'

type App = { id: typeof COURSE.id; name: string; lang: string; port: number; flag: ComponentChildren }
/** Drawn here because Windows shows flag emoji as letters. */
const APPS: App[] = [
  {
    id: 'pt', name: 'Português', lang: 'pt-PT', port: 5173,
    flag: <><path fill="#d8232a" d="M0 0h30v20H0z" /><path fill="#0b6b3a" d="M0 0h12v20H0z" /><circle cx="12" cy="10" r="4.6" fill="#f6d32d" /><path fill="#d8232a" d="M9.2 7h5.6v3.6a2.8 2.8 0 0 1-5.6 0z" /><path fill="#fff" d="M10.6 8.3h2.8v2.2a1.4 1.4 0 0 1-2.8 0z" /></>,
  },
  {
    id: 'uk', name: 'Українська', lang: 'uk', port: 5189,
    flag: <><path fill="#0f5fb8" d="M0 0h30v10H0z" /><path fill="#ffd500" d="M0 10h30v10H0z" /></>,
  },
]
/** The Ukrainian app lives in a folder of the Portuguese one. While developing, each has its own port. */
const address = ({ id, port }: App) =>
  id === COURSE.id ? '#/' : import.meta.env.DEV ? `http://${location.hostname}:${port}/` : id === 'uk' ? 'uk/' : '../'

/** Each language is named in itself, so that whoever needs it can read it. */
export function LanguageSwitch() {
  return (
    <nav class="languages" aria-label={S.languages}>
      {APPS.map(app => (
        <a key={app.id} href={address(app)} lang={app.lang} aria-current={app.id === COURSE.id ? 'page' : undefined}>
          <svg viewBox="0 0 30 20" aria-hidden="true">{app.flag}</svg>
          {app.name}
        </a>
      ))}
    </nav>
  )
}
