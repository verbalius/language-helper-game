import { LINES, PHONE_RATE, throughPhone, type PhoneLine } from '../core/phone.ts'
import { audioUrl, stopRecording } from './audio.ts'

let context: AudioContext | undefined
let playing: AudioBufferSourceNode | undefined
let turn = 0

export function hangUp() {
  turn++
  playing?.stop()
  playing = undefined
}

/** Plays a recording as heard on the phone. Every time, other packets get lost. Says whether there was sound. */
export async function speakOnPhone(text: string, line: PhoneLine): Promise<boolean> {
  stopRecording()
  hangUp()
  const mine = turn
  try {
    context ??= new AudioContext()
    void context.resume()
    const response = await fetch(audioUrl(text))
    if (!response.ok) return false
    const clean = await context.decodeAudioData(await response.arrayBuffer())
    if (mine !== turn) return true
    const heard = throughPhone(clean.getChannelData(0), clean.sampleRate, LINES[line], Math.random)
    const buffer = context.createBuffer(1, heard.length, PHONE_RATE)
    buffer.copyToChannel(heard as Float32Array<ArrayBuffer>, 0)
    playing = new AudioBufferSourceNode(context, { buffer })
    playing.connect(context.destination)
    playing.start()
    return true
  } catch {
    return false
  }
}
