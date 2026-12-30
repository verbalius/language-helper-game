import { useEffect, useMemo, useState } from 'preact/hooks'
import { COURSE } from '../../content/index.ts'
import type { Letter, Script } from '../../content/course.ts'
import { shuffle } from '../../core/shuffle.ts'
import { keepAudio } from '../../speech/audio.ts'
import { speak } from '../../speech/speak.ts'
import { Feedback } from '../components/Feedback.tsx'
import { Page } from '../components/Page.tsx'
import { Foreign, Rich, Speak } from '../components/Text.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

type Question = { ask: string; shown: string; said: string; right: string; options: string[] }

/** First the sound of every letter, then whole words. Wrong options come from letters already met. */
function questions({ lessons, latin, strings }: Script, n: number): Question[] {
  const met = lessons.slice(0, n + 1).flatMap(l => l.letters)
  const make = (l: Letter, ask: string, shown: string, value: (l: Letter) => string): Question => {
    const others = [...new Set(shuffle(met, Math.random).map(value))].filter(v => v !== value(l)).slice(0, 3)
    return { ask, shown, said: l.word, right: value(l), options: shuffle([value(l), ...others], Math.random) }
  }
  const { letters } = lessons[n]!
  return [
    ...shuffle(letters, Math.random).map(l => make(l, strings.askSound, l.letter, x => x.sound)),
    ...shuffle(letters, Math.random).map(l => make(l, strings.askReading, l.word, x => latin(x.word))),
  ]
}

export function AlphabetList({ script }: { script: Script }) {
  const { progress } = useProgress()
  const done = progress.alphabet ?? 0
  return (
    <Page title={script.strings.alphabet}>
      <ol class="steps">
        {script.lessons.map((l, i) => (
          <li key={l.title}><a href={`#/alphabet/${i + 1}`}><span>{l.title}<br /><Foreign class="soft">{l.letters.map(x => x.letter[0]).join(' ')}</Foreign></span>{i < done && <span class="soft">✓ {S.stepDone}</span>}</a></li>
        ))}
      </ol>
    </Page>
  )
}

export function AlphabetLesson({ script, n }: { script: Script; n: number }) {
  const { progress, update } = useProgress()
  const lesson = script.lessons[n]!
  const all = useMemo(() => questions(script, n), [])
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
              <span>{l.sound}<br /><Foreign>{l.word}</Foreign> <span class="soft">{script.latin(l.word)}, {l.meaning}</span></span>
            </button>
          </li>
        ))}
      </ul>
      <div class="actions"><button class="btn" data-next onClick={() => { setTurn(0); scrollTo(0, 0) }}>{S.grammarStart}</button></div>
    </Page>
  )
  if (!current) {
    const last = n + 1 === script.lessons.length
    return (
      <Page title={script.strings.lessonDone}>
        <p>{script.strings.lessonDoneText(all.length - mistakes, all.length)}</p>
        <div class="actions">
          <a class="btn" href={last ? '#/block/1/words' : `#/alphabet/${n + 2}`}>{last ? script.strings.firstBlock : script.strings.nextLesson}</a>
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
    const rest = queue.slice(1)
    if (picked !== current.right) rest.push(current)
    setQueue(rest)
    setPicked(undefined)
    setTurn(turn + 1)
    if (!rest.length) update(p => (n === (p.alphabet ?? 0) ? { ...p, alphabet: n + 1 } : p))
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
              <Feedback verdict={picked === current.right ? 'correct' : 'wrong'} answer={current.shown} meaning={current.right} />
              <Speak text={current.said} />
              <div class="actions"><button class="btn" data-next ref={el => el?.focus()} onClick={next}>{S.next}</button></div>
            </>
          )}
      </div>
    </Page>
  )
}
