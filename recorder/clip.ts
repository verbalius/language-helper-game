export type Problem = 'empty' | 'loud' | 'quiet' | 'noisy' | 'cut'
/** `clarity` is how far the voice stands above the background noise, in decibels. */
export type Report = { problems: Problem[]; clarity: number }

const FRAME = 0.01 // seconds
const LOUDNESS = 0.126 // −18 dB, the same as the generated voice
const PEAK = 0.8
const BEFORE = 0.45 // seconds of silence around the clip, as in scripts/make-audio.py
const AFTER = 0.55

export const rms = (s: Float32Array) => Math.sqrt(s.reduce((sum, v) => sum + v * v, 0) / (s.length || 1))
export const decibels = (level: number) => 20 * Math.log10(Math.max(level, 1e-5))
const peakOf = (s: Float32Array) => s.reduce((max, v) => Math.max(max, Math.abs(v)), 0)

/** Finds the speech: every 10 ms piece that is clearly louder than the background. */
function measure(samples: Float32Array, rate: number) {
  const size = Math.round(rate * FRAME)
  const levels = Array.from({ length: Math.floor(samples.length / size) }, (_, i) => rms(samples.subarray(i * size, (i + 1) * size)))
  const sorted = levels.toSorted((a, b) => a - b)
  const noise = sorted[Math.floor(sorted.length / 10)] ?? 0
  const loudest = sorted.at(-1) ?? 0
  // The end of a Portuguese word is often whispered, so the limit is low.
  const limit = Math.max(noise * 3, loudest * 0.01)
  const speech = loudest < 0.003 ? [] : levels.flatMap((level, i) => (level > limit ? [i] : []))
  const loudness = Math.sqrt(speech.reduce((sum, i) => sum + levels[i]! ** 2, 0) / (speech.length || 1))
  return { size, frames: levels.length, noise, speech, loudness }
}

export function inspect(samples: Float32Array, rate: number): Report {
  const { frames, noise, speech, loudness } = measure(samples, rate)
  if (!speech.length) return { problems: ['empty'], clarity: 0 }
  const clarity = Math.round(decibels(loudness) - decibels(noise))
  const peak = peakOf(samples)
  const problems: Problem[] = []
  if (peak >= 0.99) problems.push('loud')
  if (peak < 0.05) problems.push('quiet')
  if (clarity < 30) problems.push('noisy')
  if (speech[0]! < 3 || speech.at(-1)! > frames - 4) problems.push('cut')
  return { problems, clarity }
}

/** Turns a take into a clip for the game: trimmed, equally loud, with soft edges and silence around it. */
export function prepare(samples: Float32Array, rate: number): Float32Array {
  const { size, speech, loudness } = measure(samples, rate)
  if (!speech.length) throw new Error('no speech in this take')
  const at = (seconds: number) => Math.round(seconds * rate)
  const voice = samples.subarray(Math.max(0, speech[0]! * size - at(0.08)), (speech.at(-1)! + 1) * size + at(0.15))
  const gain = Math.min(LOUDNESS / loudness, PEAK / peakOf(voice))
  const before = at(BEFORE)
  const clip = new Float32Array(before + voice.length + at(AFTER))
  voice.forEach((v, i) => {
    clip[before + i] = v * gain * Math.min(1, i / at(0.03), (voice.length - 1 - i) / at(0.08))
  })
  return clip
}
