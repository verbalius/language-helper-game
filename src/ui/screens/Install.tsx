import { COURSE } from '../../content/index.ts'
import { InstallGuide } from '../components/InstallGuide.tsx'
import { Page } from '../components/Page.tsx'
import { go } from '../state.ts'
import { WORDS } from '../start-words.ts'

export const Install = () => <Page><InstallGuide words={WORDS[COURSE.native]} onDone={() => go('/')} /></Page>
