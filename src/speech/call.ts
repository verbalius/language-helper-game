import { LINES, PHONE_RATE, throughPhone, type PhoneLine } from '../core/phone.ts'
import { audioUrl, playThrough, SKIP } from './audio.ts'
import { phaseOf, take } from './playing.ts'

/** What the voice on the phone is called among the sounds, to tell it from the clean recording of the same line. */
export const onPhone = (text: string) => `phone: ${text}`

/**
 * One player for the whole call, started by a press: iPhones let it go on by itself afterwards.
 * It plays finished files, because the Web Audio player falls silent when the learner switches apps.
 */
let phone: HTMLAudioElement | undefined

function wav(samples: Float32Array, rate: number): string {
  const bytes = new DataView(new ArrayBuffer(44 + samples.length * 2))
  const put = (at: number, s: string) => [...s].forEach((c, i) => bytes.setUint8(at + i, c.charCodeAt(0)))
  put(0, 'RIFF'); bytes.setUint32(4, 36 + samples.length * 2, true); put(8, 'WAVEfmt ')
  bytes.setUint32(16, 16, true); bytes.setUint16(20, 1, true); bytes.setUint16(22, 1, true)
  bytes.setUint32(24, rate, true); bytes.setUint32(28, rate * 2, true); bytes.setUint16(32, 2, true); bytes.setUint16(34, 16, true)
  put(36, 'data'); bytes.setUint32(40, samples.length * 2, true)
  samples.forEach((x, i) => bytes.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x)) * 32767, true))
  return URL.createObjectURL(new Blob([bytes.buffer as ArrayBuffer], { type: 'audio/wav' }))
}

/** The recording as heard on the phone. Every time, other packets get lost. */
async function overTheLine(text: string, line: PhoneLine): Promise<string | undefined> {
  try {
    const response = await fetch(audioUrl(text))
    if (!response.ok) return undefined
    // Only turns the file into samples, which works without any sound output.
    const clean = await new OfflineAudioContext(1, 1, 48000).decodeAudioData(await response.arrayBuffer())
    return wav(throughPhone(clean.getChannelData(0).subarray(SKIP * clean.sampleRate), clean.sampleRate, LINES[line], Math.random), PHONE_RATE)
  } catch {
    return undefined
  }
}

/**
 * Says a line on the phone; `asking` is the learner's own request to hear it again, said first.
 * Resolves to whether there was sound. Pressing again while the line plays changes nothing.
 */
export async function speakOnPhone(text: string, line: PhoneLine, asking?: string): Promise<boolean> {
  if (phaseOf(onPhone(text))) return true
  const el = (phone ??= new Audio())
  const turn = take(onPhone(text), () => el.pause(), () => el.currentTime)
  const coming = overTheLine(text, line)
  // Within the press itself, or iPhones would refuse the line that comes later.
  el.src = asking ? audioUrl(asking) : (SILENCE ??= wav(new Float32Array(80), PHONE_RATE))
  const before = asking ? playThrough(el, turn) : el.play().catch(() => {})
  const url = await coming
  await before
  if (url && turn.mine()) {
    el.src = url
    await playThrough(el, turn)
  }
  if (url) URL.revokeObjectURL(url)
  turn.done()
  return url !== undefined
}
let SILENCE: string | undefined
