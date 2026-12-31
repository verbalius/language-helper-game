import { useEffect, useMemo, useState } from 'preact/hooks'
import { COURSE } from '../../content/index.ts'
import type { Letter } from '../../content/course.ts'
import { shuffle } from '../../core/shuffle.ts'
import { keepAudio } from '../../speech/audio.ts'
import { speak, stopSpeaking } from '../../speech/speak.ts'
import { WrongPick } from '../components/Mistake.tsx'
import { Feedback } from '../components/Feedback.tsx'
import { Page } from '../components/Page.tsx'
import { Foreign, Rich, Speak, Speaker } from '../components/Text.tsx'
import { saveNow } from '../cloud.ts'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

const { lessons, strings } = COURSE.letters
const readingOf = (l: Letter) => l.reading ?? COURSE.script?.latin(l.word) ?? l.word

type Question = { ask: string; shown: string; said: string; right: string; options: string[]; owner: (option: string) => string | undefined }

/** First the sound of every letter, then whole words. Wrong options come from letters already met. */
function questions(n: number): Question[] {
  const met = lessons.slice(0, n + 1).flatMap(l => l.letters)
  const make = (l: Letter, ask: string, shown: string, value: (l: Letter) => string, name: 'letter' | 'word'): Question => {
    const others = [...new Set(shuffle(met, Math.random).map(value))].filter(v => v !== value(l)).slice(0, 3)
    return { ask, shown, said: l.word, right: value(l), options: shuffle([value(l), ...others], Math.random), owner: o => met.find(x => value(x) === o)?.[name] }
  }
  const { letters } = lessons[n]!
  return [
    ...shuffle(letters, Math.random).map(l => make(l, strings.askSound, l.letter, x => x.sound, 'letter')),
    ...shuffle(letters, Math.random).map(l => make(l, strings.askReading, l.word, readingOf, 'word')),
  ]
}

export function AlphabetList() {
  const { progress } = useProgress()
  const done = progress.alphabet ?? 0
  return (
    <Page title={strings.alphabet}>
      <ol class="steps">
        {lessons.map((l, i) => (
          <li key={l.title}><a href={`#/alphabet/${i + 1}`}><span>{l.title}<br /><Foreign class="soft">{l.letters.map(x => x.letter.split(' ')[0]!.replace(',', '')).join(' ')}</Foreign></span>{i < done && <span class="soft">✓ {S.stepDone}</span>}</a></li>
        ))}
      </ol>
    </Page>
  )
}

export function AlphabetLesson({ n }: { n: number }) {
  const { progress, update } = useProgress()
  const lesson = lessons[n]!
  const all = useMemo(() => questions(n), [])
  const [queue, setQueue] = useState(all)
  const [turn, setTurn] = useState(-1)
  const [picked, setPicked] = useState<string>()
  const [mistakes, setMistakes] = useState(0)
  const current = queue[0]
  useEffect(() => { if ((progress.settings.sound ?? 'recorded') === 'recorded') keepAudio(lesson.letters.map(l => l.word)) }, [])

  if (turn < 0) return (
    <Page title={lesson.title}>
      <p><Rich text={lesson.intro} /></p>
      <ul class="letters">
        {lesson.letters.map(l => (
          <li key={l.letter}>
            <button type="button" aria-label={`${S.listenAgain}: ${l.word}`} onClick={() => speak(l.word)}>
              <Foreign class="letter">{l.letter}</Foreign>
              <span>{l.sound}<br /><Speaker of={l.word} /><Foreign>{l.word}</Foreign> <span class="soft">{readingOf(l)}, {l.meaning}</span></span>
            </button>
          </li>
        ))}
      </ul>
      <div class="actions"><button class="btn" data-next onClick={() => { setTurn(0); scrollTo(0, 0) }}>{S.grammarStart}</button></div>
    </Page>
  )
  if (!current) {
    const last = n + 1 === lessons.length
    return (
      <Page title={strings.lessonDone}>
        <p>{strings.lessonDoneText(all.length - mistakes, all.length)}</p>
        <div class="actions">
          <a class="btn" href={last ? '#/block/1/words' : `#/alphabet/${n + 2}`}>{last ? strings.firstBlock : strings.nextLesson}</a>
          <a class="btn second" href="#/">{S.home}</a>
        </div>
      </Page>
    )
  }
  const pick = (o: string) => {
    setPicked(o)
    speak(current.said)
    // A repeated question is practice, not another mistake.
    if (o !== current.right && turn < all.length) setMistakes(mistakes + 1)
  }
  const next = () => {
    stopSpeaking()
    const rest = queue.slice(1)
    if (picked !== current.right) rest.push(current)
    setQueue(rest)
    setPicked(undefined)
    setTurn(turn + 1)
    if (rest.length) return
    update(p => (n === (p.alphabet ?? 0) ? { ...p, alphabet: n + 1 } : p))
    saveNow()
  }
  return (
    <Page bar={turn / (turn + queue.length)}>
      <div class="exercise" key={turn} data-letter={current.right}>
        <p class="soft">{current.ask}</p>
        <p class="big"><Foreign>{current.shown}</Foreign></p>
        {picked === undefined
          ? <div class="actions">{current.options.map(o => <button key={o} class="opt" onClick={() => pick(o)}>{o}</button>)}</div>
          : (
            <>
              <Feedback verdict={picked === current.right ? 'correct' : 'wrong'} answer={current.shown} meaning={current.right} mistake={<WrongPick picked={picked} right={current.right} owner={current.owner(picked)} say={S.mistake.sound} />} />
              <Speak text={current.said} />
              <div class="actions"><button class="btn" data-next ref={el => el?.focus()} onClick={next}>{S.next}</button></div>
            </>
          )}
      </div>
    </Page>
  )
}
