import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { ask, checkKey } from '../src/ai/ask.ts'
import { loadChoice, saveChoice, type Choice } from '../src/ai/keys.ts'
import { PROVIDERS, type ProviderId } from '../src/ai/providers.ts'
import { LINE, readFeedback, sceneOfBlock, sceneOfCall, talkRules, teacherRules, transcript } from '../src/ai/talk.ts'
import { BLOCKS, CALLS, COURSE } from '../src/content/index.ts'
import { emptyProgress } from '../src/core/progress.ts'
import { makeBackup } from '../src/storage/backup.ts'

const KEY = 'made-up-key'
const ids = Object.keys(PROVIDERS) as ProviderId[]
const choice = (service: ProviderId): Choice => ({ service, model: PROVIDERS[service].models[0]!.id, key: KEY })
const messages = [{ from: 'learner' as const, text: 'Begin.' }, { from: 'ai' as const, text: '{"say":"Olá"}' }, { from: 'learner' as const, text: 'bom dia' }]
const asked = (service: ProviderId) => PROVIDERS[service].ask({ ...choice(service), system: 'RULES', messages, schema: LINE.schema })
const body = (r: { init: RequestInit }) => JSON.parse(r.init.body as string)
const answers = {
  claude: (text: string) => ({ stop_reason: 'end_turn', content: [{ type: 'thinking', thinking: '' }, { type: 'text', text }] }),
  openai: (text: string) => ({ status: 'completed', output: [{ type: 'reasoning' }, { type: 'message', content: [{ type: 'output_text', text }] }] }),
  gemini: (text: string) => ({ candidates: [{ finishReason: 'STOP', content: { parts: [{ thought: true, text: 'hm' }, { text }] } }] }),
}

describe('what is sent', () => {
  test('Claude', () => {
    const r = asked('claude')
    expect(r.url).toBe('https://api.anthropic.com/v1/messages')
    expect(r.init.headers).toMatchObject({ 'x-api-key': KEY, 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true' })
    expect(body(r)).toMatchObject({ system: 'RULES', output_config: { effort: 'low', format: { type: 'json_schema', schema: LINE.schema } } })
    expect(body(r).messages.map((m: { role: string }) => m.role)).toEqual(['user', 'assistant', 'user'])
  })
  test('OpenAI, which is asked not to keep the talk', () => {
    const r = asked('openai')
    expect(r.url).toBe('https://api.openai.com/v1/responses')
    expect(r.init.headers).toMatchObject({ authorization: `Bearer ${KEY}` })
    expect(body(r)).toMatchObject({ instructions: 'RULES', store: false, reasoning: { effort: 'low' }, text: { format: { type: 'json_schema', strict: true, schema: LINE.schema } } })
  })
  test('Gemini', () => {
    const r = asked('gemini')
    expect(r.url).toMatch(/\/v1beta\/models\/gemini-[\w.-]+:generateContent$/)
    expect(r.init.headers).toMatchObject({ 'x-goog-api-key': KEY })
    expect(body(r)).toMatchObject({ systemInstruction: { parts: [{ text: 'RULES' }] }, generationConfig: { responseMimeType: 'application/json', responseJsonSchema: LINE.schema, thinkingConfig: { thinkingLevel: 'LOW' } } })
    expect(body(r).contents.map((m: { role: string }) => m.role)).toEqual(['user', 'model', 'user'])
  })
  test.each(ids)('%s: the key is only ever in a header', id => {
    for (const r of [asked(id), PROVIDERS[id].check(KEY, 'm')]) expect(r.url + String(r.init.body)).not.toContain(KEY)
  })
})

describe('what comes back', () => {
  test.each(ids)('%s: the text, without the thinking', id => {
    expect(PROVIDERS[id].read(200, answers[id]('Olá'))).toEqual({ ok: true, text: 'Olá' })
  })
  test.each([
    ['claude', 401, { error: { type: 'authentication_error' } }, 'key'],
    ['claude', 400, { error: { message: 'Your credit balance is too low' } }, 'credit'],
    ['claude', 429, {}, 'busy'],
    ['claude', 529, {}, 'busy'],
    ['claude', 404, {}, 'model'],
    ['claude', 200, { stop_reason: 'refusal', content: [] }, 'declined'],
    ['claude', 200, { stop_reason: 'schema_enforcement_failed', content: [{ type: 'text', text: '{' }] }, 'other'],
    ['claude', 200, { stop_reason: 'max_tokens', content: [{ type: 'text', text: '{' }] }, 'other'],
    ['openai', 401, { error: { code: 'invalid_api_key' } }, 'key'],
    ['openai', 429, { error: { code: 'credit_balance_exhausted' } }, 'credit'],
    ['openai', 429, { error: { type: 'insufficient_quota' } }, 'credit'],
    ['openai', 429, { error: { code: 'project_spend_limit_exceeded' } }, 'credit'],
    ['openai', 429, { error: { code: 'rate_limit_exceeded' } }, 'busy'],
    ['openai', 200, { status: 'completed', output: [{ type: 'message', content: [{ type: 'refusal', refusal: 'no' }] }] }, 'declined'],
    ['openai', 200, { status: 'incomplete', output: [] }, 'other'],
    ['gemini', 400, { error: { status: 'INVALID_ARGUMENT', details: [{ reason: 'API_KEY_INVALID' }] } }, 'key'],
    ['gemini', 400, { error: { status: 'FAILED_PRECONDITION' } }, 'credit'],
    ['gemini', 429, { error: { status: 'RESOURCE_EXHAUSTED' } }, 'busy'],
    ['gemini', 200, { promptFeedback: { blockReason: 'SAFETY' } }, 'declined'],
    ['gemini', 200, { candidates: [{ finishReason: 'SAFETY' }] }, 'declined'],
    ['gemini', 200, { candidates: [{ finishReason: 'MAX_TOKENS', content: { parts: [{ text: '{' }] } }] }, 'other'],
    ['openai', 200, null, 'other'],
  ] as const)('%s %i %j means %s', (id, status, answer, why) => {
    expect(PROVIDERS[id].read(status, answer)).toEqual({ ok: false, why })
  })
})

describe('asking', () => {
  afterEach(() => vi.unstubAllGlobals())
  const reply = (status: number, data: unknown) => vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(data), { status })))
  const say = () => ask(choice('claude'), 'RULES', messages, LINE)
  test('gives a line of the right shape', async () => {
    const line = { say: 'Olá', meaning: 'Привіт', over: false }
    reply(200, answers.claude(JSON.stringify(line)))
    expect(await say()).toEqual({ ok: true, value: line, text: JSON.stringify(line) })
  })
  test.each(['not json', '{"say":1}', '{}', 'null'])('an answer of another shape is a failure: %s', async text => {
    reply(200, answers.claude(text))
    expect(await say()).toEqual({ ok: false, why: 'other' })
  })
  test('no internet', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('Failed to fetch') }))
    expect(await say()).toEqual({ ok: false, why: 'offline' })
  })
  test('a page instead of an answer', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('<html>', { status: 502 })))
    expect(await say()).toEqual({ ok: false, why: 'busy' })
  })
  test('checking a key', async () => {
    reply(200, { id: 'x' })
    expect(await checkKey(choice('openai'))).toBeUndefined()
    reply(401, {})
    expect(await checkKey(choice('openai'))).toBe('key')
  })
})

describe('the stored key', () => {
  let store: Map<string, string>
  beforeEach(() => {
    store = new Map()
    vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) })
  })
  afterEach(() => vi.unstubAllGlobals())
  test('is kept, read and deleted', () => {
    expect(loadChoice()).toBeUndefined()
    saveChoice(choice('gemini'))
    expect(loadChoice()).toEqual(choice('gemini'))
    saveChoice(undefined)
    expect(store.size).toBe(0)
  })
  test('a damaged or unknown one is ignored', () => {
    for (const bad of ['{', 'null', '{"service":"toString","model":"m","key":"k"}', '{"service":"claude","model":"m","key":""}']) {
      store.set('ai-practice', bad)
      expect(loadChoice()).toBeUndefined()
    }
  })
  test('a model that is no longer offered becomes the first one', () => {
    store.set('ai-practice', JSON.stringify({ ...choice('claude'), model: 'gone' }))
    expect(loadChoice()!.model).toBe(PROVIDERS.claude.models[0]!.id)
  })
  test('never gets into a backup', () => {
    saveChoice(choice('claude'))
    expect(makeBackup(emptyProgress())).not.toContain(KEY)
  })
})

describe('the instructions', () => {
  test('name the scene, the language and its variety', () => {
    const rules = talkRules(sceneOfCall(CALLS[0]!))
    const [taught, native] = { pt: ['never Brazilian', 'Ukrainian'], uk: ['never Russian', 'European Portuguese'], en: ['British English', 'Ukrainian'] }[COURSE.id]
    expect(rules).toContain(taught)
    expect(rules).toContain(`the same line in ${native}`)
    expect(rules).toContain(CALLS[0]!.turns[0]!.text.replace(/\u0301/g, ''))
    expect(teacherRules(sceneOfBlock(BLOCKS[0]!))).toContain(`own language is ${native}`)
  })
  test('every call and block makes a scene', () => {
    for (const s of [...CALLS.map(sceneOfCall), ...BLOCKS.map(sceneOfBlock)]) expect(talkRules(s)).not.toMatch(/undefined|\u0301/)
  })
  test('the teacher sees who said what', () => {
    expect(transcript([{ from: 'ai', text: 'Olá' }, { from: 'learner', text: 'bom dia' }])).toBe('PARTNER: Olá\nLEARNER: bom dia')
  })
  test('advice about words the learner never wrote is dropped', () => {
    const fixes = [{ said: 'eu ter', better: 'eu tenho', why: 'x' }, { said: 'inventado', better: 'y', why: 'z' }, { said: 'bom dia', better: 'Bom dia!', why: 'велика літера' }]
    expect(readFeedback({ overall: 'ok', fixes }, ['Eu ter fome', 'bom dia']).fixes).toEqual([fixes[0]])
  })
})
