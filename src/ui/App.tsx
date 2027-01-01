import { BLOCKS, CALLS, COURSE, EXTRAS } from '../content/index.ts'
import { isNew, STEPS } from '../core/progress.ts'
import { blockStatus, extraOpen } from '../core/path.ts'
import { sceneOfBlock, sceneOfCall } from '../ai/talk.ts'
import { keepAudio, spokenTexts } from '../speech/audio.ts'
import { setSound } from '../speech/speak.ts'
import { Page } from './components/Page.tsx'
import { useUpdate } from './components/Update.tsx'
import { AiSettings } from './screens/AiSettings.tsx'
import { AiTalk } from './screens/AiTalk.tsx'
import { AlphabetLesson, AlphabetList } from './screens/Alphabet.tsx'
import { BlockSteps } from './screens/BlockSteps.tsx'
import { CallList, PhoneCall } from './screens/Calls.tsx'
import { Conversation } from './screens/Conversation.tsx'
import { Forms, ExtraLesson, Trainer } from './screens/Forms.tsx'
import { Grammar } from './screens/Grammar.tsx'
import { Home } from './screens/Home.tsx'
import { Install } from './screens/Install.tsx'
import { Phrases, Words } from './screens/Lesson.tsx'
import { Review } from './screens/Review.tsx'
import { Rules } from './screens/Rules.tsx'
import { Settings } from './screens/Settings.tsx'
import { Verbs } from './screens/Verbs.tsx'
import { Welcome } from './screens/Welcome.tsx'
import { useProgress, useRoute } from './state.ts'
import { S } from './strings.ts'

function Screen() {
  const [name, id, step] = useRoute()
  const { progress } = useProgress()
  if (!name) return isNew(progress) ? <Welcome /> : <Home />
  if (name === 'settings') return <Settings />
  if (name === 'install' || name === 'carry') return <Install />
  if (name === 'verbs') return <Verbs />
  if (name === 'rules') return <Rules />
  if (name === 'forms') {
    if (!id) return <Forms />
    if (id === 'train') return <Trainer />
    const extra = EXTRAS.find(x => x.id === id)
    if (extra && extraOpen(progress, extra)) {
      if ((progress.settings.sound ?? 'recorded') === 'recorded') keepAudio(spokenTexts([], [extra]))
      return <ExtraLesson key={id} extra={extra} />
    }
  }
  if (name === 'review') return <Review />
  if (name === 'welcome') return <Welcome key={`${id}/${step}`} step={id} part={step} />
  if (name === 'alphabet') {
    if (!id) return <AlphabetList />
    if (COURSE.letters.lessons[Number(id) - 1]) return <AlphabetLesson key={id} n={Number(id) - 1} />
  }
  if (name === 'ai' && !id) return <AiSettings />
  if (name === 'calls') {
    const call = CALLS.find(c => c.id === id)
    if (call && step === 'ai') return <AiTalk key={`${id}/ai`} title={call.title} intro={call.intro} scene={sceneOfCall(call)} />
    if (call) return <PhoneCall key={id} call={call} />
    if (!id) return <CallList />
  }
  if (name === 'block') {
    const block = BLOCKS.find(b => b.id === Number(id))
    if (block && blockStatus(progress, block.id) !== 'locked') {
      const key = `${id}/${step}`
      if ((progress.settings.sound ?? 'recorded') === 'recorded') keepAudio(spokenTexts([block]))
      if (!step) return <BlockSteps block={block} />
      if (step === 'words') return <Words key={key} block={block} />
      if (step === 'grammar') return <Grammar key={key} block={block} />
      if (step === 'phrases') return <Phrases key={key} block={block} />
      if (step === 'ai') return <AiTalk key={key} title={block.title} scene={sceneOfBlock(block)} />
      if (step === STEPS[3]) return <Conversation key={key} block={block} />
    }
  }
  return <Page><p>{S.notFound}</p></Page>
}

export function App() {
  const updateButton = useUpdate()
  const [name] = useRoute()
  const { progress, saveState } = useProgress()
  setSound(progress.settings.sound ?? 'recorded')
  return (
    <>
      {saveState !== 'ok' && <div class="notice" role="alert">{S[saveState]}</div>}
      {!name && updateButton}
      <Screen />
    </>
  )
}
