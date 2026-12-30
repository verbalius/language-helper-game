import { useEffect, useRef, useState } from 'preact/hooks'
import { inspect, type Problem, type Report } from './clip.ts'
import { openMic, type Mic } from './mic.ts'
import { SoundCheck } from './SoundCheck.tsx'
import { GROUPS, TEXTS, type Group, type Text } from './texts.ts'
import { writeWav } from './wav.ts'

const ADVICE: Record<Problem, string> = {
  empty: 'Nothing was heard. Check the microphone and try again.',
  loud: 'Too loud: the sound is distorted. Move back a little or turn the microphone down.',
  quiet: 'Too quiet. Move closer or turn the microphone up.',
  noisy: 'There is a lot of background noise behind the voice.',
  cut: 'The start or end may be cut off. Pause briefly before and after speaking.',
}
const LONGEST = 30_000 // ms

type Take = { wav: Uint8Array<ArrayBuffer>; url: string; report: Report }
type Phase = 'ready' | 'starting' | 'recording' | 'saving'

const FILTER = 'recorder-group'
const MICROPHONE = 'recorder-microphone'
const FROMS = [...new Set(TEXTS.map(t => t.from))].toSorted((a, b) => a.localeCompare(b, 'en', { numeric: true }))

/** The next text without a recording after this one, looking round from the start; else simply the next one. */
function nextText(list: Text[], current: Text | undefined, done: ReadonlySet<string>): Text | undefined {
  const at = current ? list.indexOf(current) : -1
  const round = [...list.slice(at + 1), ...list.slice(0, at + 1)]
  return round.find(t => !done.has(t.name) && t !== current) ?? round[0]
}

export function Recorder({ recorded }: { recorded: string[] }) {
  const [done, setDone] = useState<ReadonlySet<string>>(new Set(recorded))
  const [group, setGroup] = useState<Group | ''>(() => (localStorage.getItem(FILTER) ?? 'slang') as Group | '')
  const [from, setFrom] = useState('')
  const list = TEXTS.filter(t => (!group || t.group === group) && (!from || t.from === from))
  const [picked, setPicked] = useState<Text>()
  const text = picked && list.includes(picked) ? picked : nextText(list, undefined, done)

  const [mic, setMic] = useState<Mic>()
  const [phase, setPhase] = useState<Phase>('ready')
  const [take, setTake] = useState<Take>()
  const [error, setError] = useState('')
  const player = useRef<HTMLAudioElement>(undefined)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const play = (url: string) => {
    player.current?.pause()
    player.current = new Audio(url)
    player.current.play().catch(() => setError('This recording could not be played.'))
  }
  const drop = () => {
    player.current?.pause()
    if (take) URL.revokeObjectURL(take.url)
    setTake(undefined)
    setError('')
  }
  const go = (to: Text | undefined) => {
    drop()
    setPicked(to)
  }

  const turnOn = async (id?: string) => {
    mic?.close()
    setMic(undefined)
    setError('')
    try {
      const opened = await openMic(id ?? localStorage.getItem(MICROPHONE) ?? undefined, () => {
        clearTimeout(timer.current)
        setMic(undefined)
        setPhase('ready')
        setError('The microphone was disconnected.')
      })
      localStorage.setItem(MICROPHONE, opened.id)
      setMic(opened)
    } catch {
      setError('The microphone could not be opened. Allow it for this page in the browser, then try again.')
    }
  }

  const record = async () => {
    if (!mic || !text) return
    drop()
    setPhase('starting')
    await mic.start()
    setPhase('recording')
    timer.current = setTimeout(stop, LONGEST)
  }
  const stop = () => {
    if (!mic) return
    clearTimeout(timer.current)
    const samples = mic.stop()
    const wav = writeWav(samples, mic.rate) as Uint8Array<ArrayBuffer>
    setTake({ wav, url: URL.createObjectURL(new Blob([wav], { type: 'audio/wav' })), report: inspect(samples, mic.rate) })
    setPhase('ready')
  }
  const save = async () => {
    if (!take || !text) return
    setPhase('saving')
    setError('')
    try {
      const response = await fetch(`/api/takes/${text.name}`, { method: 'PUT', body: take.wav })
      if (!response.ok) throw new Error(((await response.json()) as { error: string }).error)
      const now = new Set(done).add(text.name)
      setDone(now)
      go(nextText(list, text, now))
    } catch (e) {
      setError(`Not saved: ${e instanceof Error ? e.message : e}. The recording is still here; try again.`)
    }
    setPhase('ready')
  }

  const canSave = phase === 'ready' && !!take && !take.report.problems.includes('empty')
  const step = (by: number) => {
    if (phase === 'ready' && !take && text) go(list[(list.indexOf(text) + by + list.length) % list.length])
  }
  const toggle = () => (phase === 'recording' ? stop() : phase === 'ready' ? void record() : undefined)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // A focused button or list keeps its own keys.
      if (!mic || e.repeat || e.metaKey || e.ctrlKey || e.altKey || (e.target as Element).closest('button, select')) return
      const action = {
        ' ': toggle,
        Enter: () => canSave && void save(),
        l: () => take && phase === 'ready' && play(take.url),
        ArrowLeft: () => step(-1),
        ArrowRight: () => step(1),
      }[e.key]
      if (!action) return
      e.preventDefault()
      action()
    }
    // After a mouse click the keys should work again at once.
    const onClick = (e: MouseEvent) => e.detail > 0 && (e.target as Element).closest('button')?.blur()
    const onLeave = (e: BeforeUnloadEvent) => take && e.preventDefault()
    addEventListener('keydown', onKey)
    addEventListener('click', onClick)
    addEventListener('beforeunload', onLeave)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('click', onClick)
      removeEventListener('beforeunload', onLeave)
    }
  })

  const doneHere = list.filter(t => done.has(t.name)).length
  const doneInAll = TEXTS.filter(t => done.has(t.name)).length
  const locked = phase !== 'ready' || !!take

  return (
    <div class="page">
      <header class="top">
        <strong>Voice recorder</strong>
        <span class="soft">{doneInAll} of {TEXTS.length} recorded</span>
      </header>
      <main>
        <div class="filters">
          <label>
            Record
            <select value={group} disabled={locked} onChange={e => {
              localStorage.setItem(FILTER, e.currentTarget.value)
              setGroup(e.currentTarget.value as Group | '')
              go(undefined)
            }}>
              {Object.entries(GROUPS).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
              <option value="">Everything</option>
            </select>
          </label>
          <label>
            From
            <select value={from} disabled={locked} onChange={e => {
              setFrom(e.currentTarget.value)
              go(undefined)
            }}>
              <option value="">the whole game</option>
              {FROMS.map(f => <option key={f}>{f}</option>)}
            </select>
          </label>
          <span class="soft">{list.length - doneHere} left here</span>
        </div>

        {text ? (
          <section class={`card script ${phase === 'recording' ? 'live' : ''}`}>
            <p class="soft">{text.from}{done.has(text.name) && ', recorded'}</p>
            <p class="big pt" lang="pt-PT">{text.text}</p>
            <p class="soft" lang="uk">{text.meaning}</p>
          </section>
        ) : <p class="card">Nothing here. Choose another group or block.</p>}

        <div role="status">
          {phase === 'recording' && <p class="report warn">Recording. Speak now.</p>}
          {phase === 'saving' && <p class="report">Saving…</p>}
          {phase === 'ready' && take && (
            <div class={`report ${take.report.problems.length ? 'warn' : ''}`}>
              {take.report.problems.map(p => <p key={p}>{ADVICE[p]}</p>)}
              {!take.report.problems.length && <p>Sounds clean. The voice is {take.report.clarity} dB above the background noise.</p>}
            </div>
          )}
        </div>
        {error && <p class="notice" role="alert">{error}</p>}

        {!mic && <button class="btn" onClick={() => void turnOn()}>Turn on the microphone</button>}
        {mic && text && (
          <>
            {take && <button class="btn" disabled={!canSave} onClick={() => void save()}>Save and go on<kbd>Enter</kbd></button>}
            <button class={`btn ${take ? 'second' : ''}`} disabled={phase === 'starting' || phase === 'saving'} onClick={toggle}>
              {phase === 'recording' ? 'Stop' : take ? 'Record again' : 'Record'}<kbd>Space</kbd>
            </button>
            {take ? (
              <div class="row">
                <button class="btn second" disabled={phase !== 'ready'} onClick={() => play(take.url)}>Listen<kbd>L</kbd></button>
                <button class="btn second" disabled={phase !== 'ready'} onClick={drop}>Discard</button>
              </div>
            ) : (
              <div class="row">
                <button class="btn second" disabled={locked} onClick={() => step(-1)}>Back<kbd>←</kbd></button>
                <button class="btn second" disabled={locked} onClick={() => play(`/api/clips/${text.name}`)}>Hear the game’s version</button>
                <button class="btn second" disabled={locked} onClick={() => step(1)}>Skip<kbd>→</kbd></button>
              </div>
            )}
            <SoundCheck mic={mic} busy={locked} onPick={id => void turnOn(id)} />
          </>
        )}
      </main>
    </div>
  )
}
