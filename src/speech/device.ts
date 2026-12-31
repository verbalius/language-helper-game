import { COURSE } from '#course'
import { phaseOf, take } from './playing.ts'

type VoiceLike = { lang: string; name: string }

/**
 * Only Chromium browsers were found to honour the requested voice. Firefox and
 * Electron list a Portuguese voice, then read with the system's own language.
 */
export const honoursVoice = (userAgent: string) => /Chrome\//.test(userAgent) && !/Electron|Claude\//.test(userAgent)

const quality = (name: string) => (/premium|natural|neural/i.test(name) ? 2 : /enhanced/i.test(name) ? 1 : 0)

/** Index of the best voice for the language taught, or -1. A Brazilian voice does not count as European Portuguese. */
export function pickVoice(voices: readonly VoiceLike[], lang = COURSE.lang): number {
  let best = -1
  voices.forEach((v, i) => {
    if (v.lang.replace('_', '-').toLowerCase() !== lang.toLowerCase()) return
    if (best === -1 || quality(v.name) > quality(voices[best]!.name)) best = i
  })
  return best
}

/** Looked up every time: browsers replace their voice objects, and a stale one falls back to the system language. */
function currentVoice(): SpeechSynthesisVoice | undefined {
  const voices = globalThis.speechSynthesis?.getVoices() ?? []
  return voices[pickVoice(voices)]
}

export const hasDeviceVoice = () => currentVoice() !== undefined

/** Reports whether a fitting voice exists, now and whenever the list changes: some browsers fill it late. */
export function watchDeviceVoice(report: (exists: boolean) => void): () => void {
  const synth = globalThis.speechSynthesis
  const check = () => report(currentVoice() !== undefined)
  check()
  synth?.addEventListener?.('voiceschanged', check)
  return () => synth?.removeEventListener?.('voiceschanged', check)
}

export const stopDevice = () => globalThis.speechSynthesis?.cancel()


/** Returns false when there is no fitting voice to speak with. */
export function speakWithDevice(text: string): boolean {
  const voice = currentVoice()
  if (!voice) return false
  if (phaseOf(text)) return true // It is being said already.
  const turn = take(text, stopDevice, () => NaN)
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.voice = voice
  u.lang = voice.lang
  u.rate = 0.9
  u.onstart = turn.heard
  u.onend = u.onerror = turn.done
  speechSynthesis.speak(u)
  return true
}
