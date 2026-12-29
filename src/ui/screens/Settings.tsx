import { useEffect, useState } from 'preact/hooks'
import { localDay, type Progress, type Sound } from '../../core/progress.ts'
import { findDeviceVoice, honoursVoice } from '../../speech/device.ts'
import { setSound, speak } from '../../speech/speak.ts'
import { makeBackup, readBackup } from '../../storage/backup.ts'
import { Page } from '../components/Page.tsx'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

const SAMPLE = 'Quem não arrisca não petisca.'
const PER_DAY = [5, 10, 15, 20, 30, 50]

export function Settings() {
  const { progress, update } = useProgress()
  const { sound = 'recorded', newPerDay, hideVulgar } = progress.settings
  const set = (change: Partial<Progress['settings']>) => update(p => ({ ...p, settings: { ...p.settings, ...change } }))
  return (
    <Page title={S.settings}>
      <label class="setting">
        {S.newPerDay}
        <select value={newPerDay} onChange={e => set({ newPerDay: Number(e.currentTarget.value) })}>
          {[...new Set([...PER_DAY, newPerDay])].sort((a, b) => a - b).map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </label>
      <label class="setting">
        <span>{S.hideVulgar}<br /><span class="soft">{S.hideVulgarHelp}</span></span>
        <input type="checkbox" checked={hideVulgar} onChange={e => set({ hideVulgar: e.currentTarget.checked })} />
      </label>
      <SoundChoice sound={sound} onChange={s => set({ sound: s })} />
      <Backup />
      <p class="aside">{S.voiceCredit}</p>
    </Page>
  )
}

function SoundChoice({ sound, onChange }: { sound: Sound; onChange: (s: Sound) => void }) {
  const [hasDevice, setHasDevice] = useState(false)
  useEffect(() => { if (honoursVoice(navigator.userAgent)) void findDeviceVoice().then(setHasDevice) }, [])
  const choose = (s: Sound) => {
    onChange(s)
    setSound(s)
    speak(SAMPLE)
  }
  const option = (value: Sound, name: string, help: string, disabled = false) => (
    <label>
      <input type="radio" name="sound" checked={sound === value} disabled={disabled} onChange={() => choose(value)} />
      <span>{name}<br /><span class="soft">{help}</span></span>
    </label>
  )
  return (
    <>
      <fieldset class="choice">
        <legend>{S.sound}</legend>
        {option('recorded', S.soundRecorded, S.soundRecordedHelp)}
        {option('device', S.soundDevice, hasDevice ? S.soundDeviceHelp : S.soundDeviceMissing, !hasDevice && sound !== 'device')}
      </fieldset>
      <button type="button" class="speak" onClick={() => speak(SAMPLE)}>{S.soundTry}</button>
    </>
  )
}

function Backup() {
  const { progress, update } = useProgress()
  const [message, setMessage] = useState<{ ok: boolean; text: string }>()

  const save = () => {
    const now = new Date()
    const saved = { ...progress, lastBackupAt: now.toISOString() }
    const url = URL.createObjectURL(new Blob([makeBackup(saved)], { type: 'application/json' }))
    const link = Object.assign(document.createElement('a'), { href: url, download: `portuguese-${localDay(now)}.json` })
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
    update(p => ({ ...p, lastBackupAt: saved.lastBackupAt }))
  }
  const restore = async (input: HTMLInputElement) => {
    const file = input.files?.[0]
    if (!file) return
    const result = readBackup(await file.text())
    input.value = ''
    if (!result.ok) return setMessage({ ok: false, text: result.reason === 'newer' ? S.backupNewer : S.backupDamaged })
    if (!confirm(S.backupConfirm)) return
    update(() => result.progress)
    setMessage({ ok: true, text: S.backupLoaded })
  }
  return (
    <section>
      <h2>{S.backup}</h2>
      <p class="soft">{S.backupHelp}</p>
      <div class="actions">
        <button type="button" class="btn second" onClick={save}>{S.backupSave}</button>
        <label>
          <input class="hidden-file" type="file" accept="application/json,.json" onChange={e => void restore(e.currentTarget)} />
          <span class="btn second">{S.backupLoad}</span>
        </label>
        {message && <p class={`note ${message.ok ? 'good' : 'bad'}`} role={message.ok ? 'status' : 'alert'}>{message.text}</p>}
      </div>
    </section>
  )
}
