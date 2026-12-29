import { useRegisterSW } from 'virtual:pwa-register/preact'
import { S } from '../strings.ts'

/** Lives on the start page only, so that an update never interrupts an exercise. */
export function useUpdate() {
  const { needRefresh: [ready], updateServiceWorker } = useRegisterSW()
  return ready ? <button class="notice" onClick={() => void updateServiceWorker(true)}>{S.newVersion}</button> : null
}
