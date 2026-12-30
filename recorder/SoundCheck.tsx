import { useEffect, useRef, useState } from 'preact/hooks'
import { decibels } from './clip.ts'
import { microphones, type Mic } from './mic.ts'

const roomNote = (level: number) => {
  const db = decibels(level)
  return db < -60 ? 'Room: quiet' : db < -50 ? 'Room: a little noisy' : 'Room: too noisy'
}

/** The microphone picker, a live level and how quiet the room is. */
export function SoundCheck({ mic, busy, onPick }: { mic: Mic; busy: boolean; onPick: (id: string) => void }) {
  const bar = useRef<HTMLElement>(null)
  const [room, setRoom] = useState('')
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([])

  useEffect(() => void microphones().then(setDevices), [mic])
  useEffect(() => {
    let frame = 0
    const draw = () => {
      const share = Math.max(0, Math.min(1, (decibels(mic.level()) + 60) / 60))
      if (bar.current) {
        bar.current.style.transform = `scaleX(${share})`
        bar.current.className = share > 0.92 ? 'hot' : ''
      }
      frame = requestAnimationFrame(draw)
    }
    draw()
    const timer = setInterval(() => setRoom(roomNote(mic.room())), 1000)
    return () => {
      cancelAnimationFrame(frame)
      clearInterval(timer)
    }
  }, [mic])

  return (
    <>
      <div class="sound">
        <div class="meter" aria-hidden="true"><i ref={bar} /></div>
        <span>{room}</span>
      </div>
      <label>
        Microphone{' '}
        <select value={mic.id} disabled={busy} onChange={e => onPick(e.currentTarget.value)}>
          {devices.map(d => <option key={d.deviceId} value={d.deviceId}>{d.label || 'Microphone'}</option>)}
        </select>
      </label>
    </>
  )
}
