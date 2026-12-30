import captureUrl from './capture.js?url'
import { rms } from './clip.ts'

export type Mic = {
  id: string
  rate: number
  /** Resolves once sound is really being kept. */
  start(): Promise<void>
  stop(): Float32Array
  level(): number
  /** The quietest the room has been in the last few seconds. */
  room(): number
  close(): void
}

// The key that starts or stops a take makes a click; these moments are left out.
const SKIP_START = 0.15
const SKIP_END = 0.08

/** Opens a microphone with all of the browser's sound "improvements" switched off. */
export async function openMic(id: string | undefined, onLost: () => void): Promise<Mic> {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { deviceId: id ? { ideal: id } : undefined, channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false },
  })
  const track = stream.getAudioTracks()[0]!
  const context = new AudioContext()
  await context.audioWorklet.addModule(captureUrl)
  const capture = new AudioWorkletNode(context, 'capture')
  const mute = new GainNode(context, { gain: 0 })
  context.createMediaStreamSource(stream).connect(capture).connect(mute).connect(context.destination)
  await context.resume()

  let pieces: Float32Array[] | null = null
  let skip = 0
  let started = () => {}
  let level = 0
  const recent: number[] = []
  capture.port.onmessage = ({ data }: MessageEvent<Float32Array>) => {
    level = rms(data)
    recent.push(level)
    if (recent.length > (3 * context.sampleRate) / data.length) recent.shift()
    if (!pieces) return
    if (skip > 0) skip -= data.length
    else {
      pieces.push(data)
      started()
    }
  }
  track.onended = onLost

  return {
    id: track.getSettings().deviceId ?? '',
    rate: context.sampleRate,
    start: () => new Promise(resolve => {
      skip = SKIP_START * context.sampleRate
      started = resolve
      pieces = []
    }),
    stop() {
      const all = new Float32Array((pieces ?? []).reduce((n, p) => n + p.length, 0))
      let at = 0
      for (const p of pieces ?? []) {
        all.set(p, at)
        at += p.length
      }
      pieces = null
      return all.slice(0, Math.max(0, all.length - Math.round(SKIP_END * context.sampleRate)))
    },
    level: () => level,
    room: () => Math.min(...recent, 1),
    close() {
      track.onended = null
      stream.getTracks().forEach(t => t.stop())
      void context.close()
    },
  }
}

export const microphones = async () => (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput')
