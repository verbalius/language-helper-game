import { render } from 'preact'
import '@fontsource-variable/literata/wght.css'
import '@fontsource-variable/onest/wght.css'
import { COURSE } from '../content/index.ts'
import { App } from './App.tsx'
import { address } from './components/LanguageSwitch.tsx'
import './install.ts'
import { lastCourse, rememberCourse } from './last-course.ts'
import { current, onChange, startProgress } from './state.ts'
import { isNew } from '../core/progress.ts'
import { startCloud } from './cloud.ts'
import { arrive, startCarrying } from './carry.ts'
import { leaveOldHome, moveIn } from './move.ts'
import { stopSpeaking } from '../speech/speak.ts'
import './styles.css'

addEventListener('hashchange', stopSpeaking)
// iPhones ignore the page's own request not to be zoomed.
addEventListener('gesturestart', e => e.preventDefault())

// The page itself is in the course's first language.
document.documentElement.lang = { uk: 'uk', pt: 'pt-PT', en: 'en-GB' }[COURSE.native]

const leaving = await leaveOldHome()
const arrived = leaving ? undefined : (await moveIn()) ?? (await arrive())
await startProgress()
const last = lastCourse()
if (leaving) { /* the new address is loading */ }
else if (arrived) {
  // Leaving only the part after # changed would not load the page anew.
  history.replaceState(null, '', location.pathname)
  location.replace(arrived)
} else if (COURSE.id === 'pt' && !location.hash && last && last !== 'pt') location.replace(address(last, COURSE.native, '#/'))
else {
  const remember = () => { if (!isNew(current())) rememberCourse(COURSE.id) }
  remember()
  onChange(remember)
  startCloud()
  startCarrying()
  render(<App />, document.getElementById('app')!)
}
