export type Sound = { samples: Float32Array; rate: number }

/** 16-bit mono WAV, the format voice training tools expect. */
export function writeWav(samples: Float32Array, rate: number): Uint8Array {
  const bytes = new Uint8Array(44 + samples.length * 2)
  const view = new DataView(bytes.buffer)
  const text = (at: number, s: string) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)))
  text(0, 'RIFF')
  view.setUint32(4, bytes.length - 8, true)
  text(8, 'WAVEfmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, rate, true)
  view.setUint32(28, rate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  text(36, 'data')
  view.setUint32(40, samples.length * 2, true)
  samples.forEach((v, i) => view.setInt16(44 + i * 2, Math.round(Math.max(-1, Math.min(1, v)) * 32767), true))
  return bytes
}

/** Reads the files `writeWav` makes. */
export function readWav(bytes: Uint8Array): Sound {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const text = (at: number) => String.fromCharCode(...bytes.subarray(at, at + 4))
  if (bytes.length < 46 || text(0) !== 'RIFF' || text(8) !== 'WAVE' || text(36) !== 'data' || view.getUint16(34, true) !== 16)
    throw new Error('not a 16-bit WAV file')
  const count = Math.min(view.getUint32(40, true), bytes.length - 44) >> 1
  return { samples: Float32Array.from({ length: count }, (_, i) => view.getInt16(44 + i * 2, true) / 32767), rate: view.getUint32(24, true) }
}
