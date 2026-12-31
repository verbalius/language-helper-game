type InstallEvent = Event & { prompt: () => Promise<unknown>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

let offer: InstallEvent | undefined
const listeners = new Set<() => void>()
// Comes once, soon after the page opens, and only in browsers that can install by a press.
globalThis.addEventListener?.('beforeinstallprompt', e => {
  e.preventDefault()
  offer = e as InstallEvent
  listeners.forEach(l => l())
})
export const canInstall = () => offer !== undefined
export function onInstallOffer(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}
/** Whether the learner agreed. Each offer can be used once. */
export async function install(): Promise<boolean> {
  const mine = offer
  offer = undefined
  if (!mine) return false
  await mine.prompt()
  return (await mine.userChoice).outcome === 'accepted'
}

/** iPads say they are Macs. */
export const isIos = () => /iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
export const isAndroid = () => /Android/.test(navigator.userAgent)
export const isInstalled = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true

const SEEN = 'install-guide-seen'
/** Whether to explain the home screen to somebody new. */
export const guideNeeded = () => (isIos() || isAndroid()) && !isInstalled() && !guideSeen()
const guideSeen = () => { try { return localStorage.getItem(SEEN) !== null } catch { return false } }
export const rememberGuide = () => { try { localStorage.setItem(SEEN, '1') } catch { /* shown again next time */ } }
