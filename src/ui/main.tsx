import { render } from 'preact'
import '@fontsource-variable/literata/wght.css'
import '@fontsource-variable/onest/wght.css'
import { App } from './App.tsx'
import { startProgress } from './state.ts'
import './styles.css'

await startProgress()
render(<App />, document.getElementById('app')!)
