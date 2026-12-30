import { PROVIDERS, type ProviderId } from './providers.ts'

export type Choice = { service: ProviderId; model: string; key: string }

/** Apart from the progress on purpose: the key must never get into a backup or onto Google Drive. */
const PLACE = 'ai-practice'

export function loadChoice(): Choice | undefined {
  try {
    const c = JSON.parse(localStorage.getItem(PLACE) ?? 'null') as Choice | null
    if (!c || !Object.hasOwn(PROVIDERS, c.service) || typeof c.key !== 'string' || !c.key) return undefined
    const { models } = PROVIDERS[c.service]
    return { service: c.service, key: c.key, model: models.some(m => m.id === c.model) ? c.model : models[0]!.id }
  } catch {
    return undefined
  }
}

/** Says whether it could be stored. */
export function saveChoice(c: Choice | undefined): boolean {
  try {
    if (c) localStorage.setItem(PLACE, JSON.stringify(c))
    else localStorage.removeItem(PLACE)
    return true
  } catch {
    return false
  }
}
