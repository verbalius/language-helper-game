type VoiceLike = { lang: string; name: string }

/**
 * Only Chromium browsers were found to honour the requested voice. Firefox and
 * Electron list a Portuguese voice, then read with the system's own language.
 */
export const honoursVoice = (userAgent: string) => /Chrome\//.test(userAgent) && !/Electron|Claude\//.test(userAgent)

const quality = (name: string) => (/premium|natural|neural/i.test(name) ? 2 : /enhanced/i.test(name) ? 1 : 0)

/** Index of the best European Portuguese voice, or -1. */
export function pickVoice(voices: readonly VoiceLike[]): number {
  let best = -1
  voices.forEach((v, i) => {
    if (v.lang.replace('_', '-').toLowerCase() !== 'pt-pt') return
    if (best === -1 || quality(v.name) > quality(voices[best]!.name)) best = i
  })
  return best
}

/** Looked up every time: browsers replace their voice objects, and a stale one falls back to the system language. */
function currentVoice(): SpeechSynthesisVoice | undefined {
  const voices = globalThis.speechSynthesis?.getVoices() ?? []
  return voices[pickVoice(voices)]
}

/** Resolves to whether a European Portuguese voice exists. Some browsers list voices late. */
export function findDeviceVoice(): Promise<boolean> {
  const synth = globalThis.speechSynthesis
  if (!synth) return Promise.resolve(false)
  if (currentVoice()) return Promise.resolve(true)
  return new Promise(resolve => {
    const finish = () => {
      clearTimeout(timer)
      synth.removeEventListener('voiceschanged', check)
      resolve(currentVoice() !== undefined)
    }
    const check = () => { if (currentVoice()) finish() }
    const timer = setTimeout(finish, 2000)
    synth.addEventListener('voiceschanged', check)
  })
}

/** Returns false when there is no European Portuguese voice to speak with. */
export function speakWithDevice(text: string): boolean {
  const voice = currentVoice()
  if (!voice) return false
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.voice = voice
  u.lang = voice.lang
  u.rate = 0.9
  speechSynthesis.speak(u)
  return true
}
