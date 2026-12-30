import type { Sound } from '../core/progress.ts'
import { playRecording, stopRecording } from './audio.ts'
import { speakWithDevice, stopDevice } from './device.ts'

let sound: Sound = 'recorded'
export const setSound = (s: Sound) => { sound = s }

export function speak(text: string) {
  if (sound === 'device' && speakWithDevice(text)) stopRecording()
  else playRecording(text)
}

/** Nothing said about one exercise may run into the next. */
export function stopSpeaking() {
  stopRecording()
  stopDevice()
}
