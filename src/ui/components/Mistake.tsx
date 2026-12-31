import { COURSE, ITEMS, VERBS } from '../../content/index.ts'
import { normalise, type Check } from '../../core/answer.ts'
import { difference, explain, type Mistake, type Part } from '../../core/mistake.ts'
import { S } from '../strings.ts'
import { Feedback } from './Feedback.tsx'
import { Foreign, Rich } from './Text.tsx'

const { article } = COURSE.answers
/** Every word taught, with and without its article. */
const MEANINGS = new Map([...ITEMS.values()].flatMap(i => {
  const text = normalise(i.text)
  return [[text, i.meaning], [article ? text.replace(article, '') : text, i.meaning]] as const
}))
const LANGUAGE = { verbs: VERBS, tenses: COURSE.tenses, rules: COURSE.answers, meaningOf: (w: string) => MEANINGS.get(w) }

function describe(m: Mistake): string {
  const say = S.mistake
  if (m.kind === 'missing' || m.kind === 'extra') return say[m.kind](m.words)
  if (m.kind === 'word') return say.word(m.word, m.meaning)
  if (m.kind !== 'form') return say[m.kind]
  if (m.tenses) return say.tense(S.tenses[m.tenses[0]]!, S.tenses[m.tenses[1]]!)
  return m.typed && m.wanted ? say.person(m.typed, m.wanted) : say.form(m.inf, m.wanted)
}
/** Here the letters have nothing to do with each other, so marking them would only confuse. */
const UNLIKE: Mistake['kind'][] = ['other', 'word', 'order']

const Marked = ({ parts }: { parts: Part[] }) => <>{parts.map((p, i) => (p.wrong ? <mark key={i}>{p.text}</mark> : p.text))}</>

/** The verdict on a typed answer, with the wrong letters marked and the kind of mistake named. */
export function TypedFeedback({ check, typed, answers, meaning, tense, show = s => s }: { check: Check; typed: string; answers: string[]; meaning?: string; tense?: string; show?: (answer: string) => string }) {
  // For "almost right", compare with the answer that was accepted.
  const found = explain(typed, check.verdict === 'wrong' ? answers : [check.expected], { ...LANGUAGE, tense })
  const answer = show(found?.expected ?? check.expected)
  const plain = (text: string): Part[] => [{ text, wrong: false }]
  const [mine, right] = !found || UNLIKE.includes(found.mistake.kind) ? [plain(typed.trim()), plain(answer)] : difference(typed.trim(), answer)
  return (
    <Feedback verdict={check.verdict} answer={answer} marked={<Marked parts={right} />} meaning={meaning} mistake={found && (
      <div class="mistake" data-mistake={found.mistake.kind}>
        <div>{S.mistake.typed} <Foreign><Marked parts={mine} /></Foreign></div>
        <div><Rich text={describe(found.mistake)} /></div>
      </div>
    )} />
  )
}

/** What the wrong option would have been right for. */
export function WrongPick({ picked, owner, right, foreign, say = S.mistake.word }: { picked: string; right: string; owner?: string; foreign?: boolean; say?: (text: string, picked: string) => string }) {
  if (picked === right) return null
  return (
    <div class="mistake" data-mistake="pick">
      <div>{owner ? <Rich text={say(owner, picked)} /> : <>{S.mistake.picked} {foreign ? <Foreign>{picked}</Foreign> : picked}</>}</div>
    </div>
  )
}
