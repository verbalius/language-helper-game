import { useEffect, useState } from 'preact/hooks'
import { COURSE } from '../../content/index.ts'
import { localDay, type Progress, type Sound } from '../../core/progress.ts'
import { honoursVoice, watchDeviceVoice } from '../../speech/device.ts'
import { setSound, speak } from '../../speech/speak.ts'
import { makeBackup, readBackup } from '../../storage/backup.ts'
import { Page } from '../components/Page.tsx'
import { useDrive } from '../cloud.ts'
import { useProgress } from '../state.ts'
import { S } from '../strings.ts'

/** iPads call themselves Macs, but only they have a touch screen. */
const APPLE_TOUCH = /iPhone|iPad|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1
/** One page for both apps, in both languages. */
const PRIVACY = COURSE.id === 'pt' ? 'privacy.html#uk' : '../privacy.html#pt'
const PER_DAY = [5, 10, 15, 20, 30, 50]

export function Settings() {
  const { progress, update } = useProgress()
  const { sound = 'recorded', newPerDay, hideVulgar, latinHidden } = progress.settings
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
      {COURSE.script && (
        <label class="setting">
          <span>{COURSE.script.strings.latin}<br /><span class="soft">{COURSE.script.strings.latinHelp}</span></span>
          <input type="checkbox" checked={!latinHidden} onChange={e => set({ latinHidden: !e.currentTarget.checked })} />
        </label>
      )}
      <SoundChoice sound={sound} onChange={s => set({ sound: s })} />
      <Backup />
      <p class="aside">{S.voiceCredit}</p>
    </Page>
  )
}

function SoundChoice({ sound, onChange }: { sound: Sound; onChange: (s: Sound) => void }) {
  const [hasDevice, setHasDevice] = useState(false)
  useEffect(() => (honoursVoice(navigator.userAgent) ? watchDeviceVoice(setHasDevice) : undefined), [])
  const choose = (s: Sound) => {
    onChange(s)
    setSound(s)
    speak(COURSE.sample)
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
      <button type="button" class="speak" onClick={() => speak(COURSE.sample)}>{S.soundTry}</button>
    </>
  )
}

function Drive() {
  const { available, state, start } = useDrive()
  if (!available) return null
  const result = typeof state === 'object' ? state : undefined
  return (
    <>
      <button type="button" class="btn second" data-drive disabled={state === 'busy'} onClick={() => void start()}>{state === 'busy' ? S.driveBusy : S.drive}</button>
      <p class="soft">{S.driveHelp} <a href={PRIVACY}>{S.privacy}</a></p>
      {result && <p class={`note ${result.ok ? 'good' : 'bad'}`} role={result.ok ? 'status' : 'alert'}>{result.ok ? S.driveDone : S.driveProblem[result.reason]}</p>}
    </>
  )
}

function Backup() {
  const { progress, update } = useProgress()
  const [message, setMessage] = useState<{ ok: boolean; text: string }>()

  const makeFile = () => {
    const now = new Date()
    const lastBackupAt = now.toISOString()
    const file = new File([makeBackup({ ...progress, lastBackupAt })], `${COURSE.backupName}-${localDay(now)}.json`, { type: 'application/json' })
    return { file, done: () => update(p => ({ ...p, lastBackupAt })) }
  }
  const save = () => {
    const { file, done } = makeFile()
    const url = URL.createObjectURL(file)
    Object.assign(document.createElement('a'), { href: url, download: file.name }).click()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
    done()
  }
  // On iPhone and iPad this offers "Save to Files", which includes iCloud Drive.
  const canShare = APPLE_TOUCH && navigator.canShare?.({ files: [new File(['{}'], 'a.json', { type: 'application/json' })] })
  const share = async () => {
    const { file, done } = makeFile()
    try {
      await navigator.share({ files: [file] })
      done()
    } catch (e) {
      // Closing the sheet is a choice, not a failure.
      if ((e as Error).name !== 'AbortError') save()
    }
  }
  const restore = async (input: HTMLInputElement) => {
    const file = input.files?.[0]
    if (!file) return
    const result = readBackup(await file.text())
    input.value = ''
    if (!result.ok) return setMessage({ ok: false, text: { newer: S.backupNewer, other: S.backupOther, damaged: S.backupDamaged }[result.reason] })
    if (!confirm(S.backupConfirm)) return
    update(() => result.progress)
    setMessage({ ok: true, text: S.backupLoaded })
  }
  return (
    <section>
      <h2>{S.backup}</h2>
      <p class="soft">{S.backupHelp}</p>
      <div class="actions">
        <Drive />
        {canShare && <button type="button" class="btn second" data-share onClick={() => void share()}>{S.backupShare}</button>}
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
