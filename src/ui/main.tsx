import { render } from 'preact'
import '@fontsource-variable/literata/wght.css'
import '@fontsource-variable/onest/wght.css'
import { COURSE } from '../content/index.ts'
import { App } from './App.tsx'
import { startProgress } from './state.ts'
import { startCloud } from './cloud.ts'
import { stopSpeaking } from '../speech/speak.ts'
import './styles.css'

addEventListener('hashchange', stopSpeaking)
// iPhones ignore the page's own request not to be zoomed.
addEventListener('gesturestart', e => e.preventDefault())

// The page itself is in the course's first language.
document.documentElement.lang = { uk: 'uk', pt: 'pt-PT', en: 'en-GB' }[COURSE.native]
document.title = COURSE.strings.appName

await startProgress()
startCloud()
render(<App />, document.getElementById('app')!)
