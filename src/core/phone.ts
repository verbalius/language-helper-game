/** Makes a clean recording sound like a phone call: narrow band, coarse steps, lost packets. */

export const PHONE_RATE = 8000
/** Phones send sound in packets of 20 ms. */
export const FRAME = PHONE_RATE / 50
/** Share of lost packets on each kind of line. */
export const LINES = { good: 0.02, fair: 0.08, bad: 0.18 } as const
export type PhoneLine = keyof typeof LINES

/** After a lost packet the next one is lost this often, because packets go missing in bursts. */
const STAYS_LOST = 0.6
const LOWEST_HZ = 300
const HIGHEST_HZ = 3400
const HISS = 0.003

type Random = () => number

function filter(input: Float32Array, rate: number, hz: number, kind: 'low' | 'high'): Float32Array {
  // Second-order Butterworth, as in the Audio EQ Cookbook.
  const w = (2 * Math.PI * hz) / rate
  const alpha = Math.sin(w) / Math.SQRT2
  const cos = Math.cos(w)
  const a0 = 1 + alpha
  const edge = (kind === 'low' ? 1 - cos : 1 + cos) / 2 / a0
  const middle = kind === 'low' ? 2 * edge : -2 * edge
  const a1 = (-2 * cos) / a0
  const a2 = (1 - alpha) / a0
  const out = new Float32Array(input.length)
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0
  for (let i = 0; i < input.length; i++) {
    const x = input[i]!
    const y = edge * x + middle * x1 + edge * x2 - a1 * y1 - a2 * y2
    x2 = x1; x1 = x
    y2 = y1; y1 = y
    out[i] = y
  }
  return out
}

function resample(input: Float32Array, rate: number): Float32Array {
  const step = rate / PHONE_RATE
  return Float32Array.from({ length: Math.floor(input.length / step) }, (_, i) => {
    const at = i * step
    const left = Math.floor(at)
    const a = input[left]!
    return a + ((input[left + 1] ?? a) - a) * (at - left)
  })
}

/** The 8-bit µ-law steps that phone networks use. */
function coarse(x: number): number {
  const MU = 255
  const level = Math.log1p(MU * Math.min(1, Math.abs(x))) / Math.log1p(MU)
  return Math.sign(x) * (Math.expm1((Math.round(level * 127) / 127) * Math.log1p(MU)) / MU)
}

/** How loud the speech is on every line, whoever speaks: the line takes the low tones away, and with them much of a deep voice. */
const LOUDNESS = 0.16
/** Above this level peaks are pressed down softly, so that they never crackle. */
const KNEE = 0.6
function evenOut(input: Float32Array): Float32Array {
  const power = Array.from({ length: Math.floor(input.length / FRAME) }, (_, n) => {
    let sum = 0
    for (let i = n * FRAME; i < (n + 1) * FRAME; i++) sum += input[i]! ** 2
    return sum / FRAME
  })
  const highest = power.reduce((m, p) => Math.max(m, p), 0)
  if (highest < 1e-7) return input
  const speech = power.filter(p => p > highest / 100)
  const gain = LOUDNESS / Math.sqrt(speech.reduce((a, b) => a + b) / speech.length)
  return input.map(x => {
    const y = Math.abs(x * gain)
    return Math.sign(x) * (y <= KNEE ? y : KNEE + (0.95 - KNEE) * Math.tanh((y - KNEE) / (0.95 - KNEE)))
  })
}

export function lostFrames(count: number, share: number, random: Random): boolean[] {
  const startsLosing = (share * (1 - STAYS_LOST)) / (1 - share)
  let lost = false
  return Array.from({ length: count }, () => (lost = random() < (lost ? STAYS_LOST : startsLosing)))
}

export function throughPhone(input: Float32Array, rate: number, share: number, random: Random): Float32Array {
  let band = input
  for (let pass = 0; pass < 2; pass++) band = filter(filter(band, rate, LOWEST_HZ, 'high'), rate, HIGHEST_HZ, 'low')
  const out = evenOut(resample(band, rate)).map(x => coarse(x + (random() - 0.5) * HISS))

  // A phone hides a lost packet by repeating the last one ever more quietly.
  lostFrames(Math.ceil(out.length / FRAME), share, random).forEach((lost, n) => {
    if (!lost) return
    for (let i = n * FRAME; i < Math.min(out.length, (n + 1) * FRAME); i++) out[i] = (out[i - FRAME] ?? 0) * 0.3
  })
  return out
}
