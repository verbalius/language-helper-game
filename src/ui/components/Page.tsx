import type { ComponentChildren } from 'preact'
import { S } from '../strings.ts'

export function Page({ children, bar, title }: { children: ComponentChildren; bar?: number; title?: string }) {
  return (
    <div class="page">
      <header class="top">
        <a href="#/">{bar === undefined ? S.home : S.close}</a>
        {bar !== undefined && (
          <div class="bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(bar * 100)}>
            <i style={{ width: `${bar * 100}%` }} />
          </div>
        )}
      </header>
      <main>
        {title && <h1>{title}</h1>}
        {children}
      </main>
    </div>
  )
}
