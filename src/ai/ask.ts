import type { Choice } from './keys.ts'
import { PROVIDERS, type Answer, type Message, type Request, type Schema, type Trouble } from './providers.ts'

/** What an answer must look like: told to the service, and checked again here. */
export type Shape<T> = { schema: Schema; fits: (v: unknown) => v is T }
export type Asked<T> = { ok: true; value: T; text: string } | { ok: false; why: Trouble }

const LONGEST_WAIT = 60_000

async function send({ url, init }: Request, stop?: AbortSignal): Promise<{ status: number; body: unknown } | Trouble> {
  const late = AbortSignal.timeout(LONGEST_WAIT)
  try {
    const response = await fetch(url, { ...init, signal: stop ? AbortSignal.any([late, stop]) : late })
    return { status: response.status, body: await response.json().catch(() => null) }
  } catch {
    return late.aborted ? 'busy' : 'offline'
  }
}

export async function ask<T>(c: Choice, system: string, messages: Message[], shape: Shape<T>, stop?: AbortSignal): Promise<Asked<T>> {
  const service = PROVIDERS[c.service]
  const got = await send(service.ask({ key: c.key, model: c.model, system, messages, schema: shape.schema }), stop)
  if (typeof got === 'string') return { ok: false, why: got }
  const answer: Answer = service.read(got.status, got.body)
  if (!answer.ok) return answer
  try {
    const value: unknown = JSON.parse(answer.text)
    if (shape.fits(value)) return { ok: true, value, text: answer.text }
  } catch { /* not what was asked for */ }
  return { ok: false, why: 'other' }
}

/** What is wrong with the key, if anything. */
export async function checkKey(c: Choice): Promise<Trouble | undefined> {
  const service = PROVIDERS[c.service]
  const got = await send(service.check(c.key, c.model))
  if (typeof got === 'string') return got
  if (got.status === 200) return undefined
  const answer = service.read(got.status, got.body)
  return answer.ok ? undefined : answer.why
}
