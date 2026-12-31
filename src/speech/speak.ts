import type { Sound } from '../core/progress.ts'
import { playRecording } from './audio.ts'
import { hasDeviceVoice, honoursVoice, speakWithDevice } from './device.ts'
import { silence } from './playing.ts'

let sound: Sound = 'recorded'
export const setSound = (s: Sound) => { sound = s }

export function speak(text: string) {
  if (sound !== 'device' || !speakWithDevice(text)) playRecording(text)
}

/** Nothing said about one exercise may run into the next. */
export const stopSpeaking = silence

/** Whether this device can say a sentence that has no recording, in the accent taught. */
export const canSayAnything = () => honoursVoice(navigator.userAgent) && hasDeviceVoice()
/** Says a sentence that has no recording. */
export function sayAnything(text: string) {
  if (canSayAnything()) speakWithDevice(text)
  else silence()
}
