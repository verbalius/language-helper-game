/** The services a learner may bring a key for: how to ask each one, and how to read its answer. */
export type ProviderId = 'claude' | 'openai' | 'gemini'
export type Message = { from: 'ai' | 'learner'; text: string }
export type Schema = Record<string, unknown>
export type Question = { key: string; model: string; system: string; messages: Message[]; schema: Schema }
export type Request = { url: string; init: RequestInit }
/** Why there is no answer, in terms the learner can act on. */
export type Trouble = 'key' | 'credit' | 'busy' | 'model' | 'declined' | 'offline' | 'other'
export type Answer = { ok: true; text: string } | { ok: false; why: Trouble }
/** Prices are in dollars for a million tokens, checked on 30 December 2026. */
export type Model = { id: string; name: string; input: number; output: number }
type Provider = {
  name: string
  keyPage: string
  models: Model[]
  ask: (q: Question) => Request
  /** Costs nothing: it only looks the model up. */
  check: (key: string, model: string) => Request
  read: (status: number, body: unknown) => Answer
}

/** Models think before they answer, and that counts too, so a short line still needs room. */
const MOST_TOKENS = 6000
const no = (why: Trouble): Answer => ({ ok: false, why })
const found = (text: string | undefined): Answer => (text ? { ok: true, text } : no('other'))
const post = (url: string, headers: Record<string, string>, body: unknown): Request => ({
  url, init: { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) },
})

function troubleOf(status: number, body: unknown): Trouble {
  const said = JSON.stringify(body ?? '')
  if (status === 401 || /API_KEY_INVALID/.test(said)) return 'key'
  // Google answers FAILED_PRECONDITION where its free use is not offered and billing is off.
  if (status === 402 || /credit.balance|insufficient_quota|spend_limit|FAILED_PRECONDITION/i.test(said)) return 'credit'
  if (status === 403) return 'key'
  if (status === 404) return 'model'
  return status === 429 || status >= 500 ? 'busy' : 'other'
}

type ClaudeAnswer = { stop_reason?: string; content?: { type: string; text?: string }[] }
type OpenAiAnswer = { status?: string; output?: { type: string; content?: { type: string; text?: string }[] }[] }
type GeminiAnswer = { promptFeedback?: { blockReason?: string }; candidates?: { finishReason?: string; content?: { parts?: { text?: string; thought?: boolean }[] } }[] }

const claudeHeaders = (key: string) => ({ 'x-api-key': key, 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true' })
const GEMINI = 'https://generativelanguage.googleapis.com/v1beta/models/'

export const PROVIDERS: Record<ProviderId, Provider> = {
  claude: {
    name: 'Claude',
    keyPage: 'https://platform.claude.com/keys/api-keys',
    models: [
      { id: 'claude-opus-5-6', name: 'Opus 5.6', input: 4, output: 20 },
      { id: 'claude-sonnet-5-6', name: 'Sonnet 5.6', input: 2, output: 10 },
      { id: 'claude-haiku-5-5', name: 'Haiku 5.5', input: 0.1, output: 0.5 },
    ],
    ask: q => post('https://api.anthropic.com/v1/messages', claudeHeaders(q.key), {
      model: q.model,
      max_tokens: MOST_TOKENS,
      system: q.system,
      messages: q.messages.map(m => ({ role: m.from === 'ai' ? 'assistant' : 'user', content: m.text })),
      output_config: { effort: 'low', format: { type: 'json_schema', schema: q.schema } },
    }),
    check: (key, model) => ({ url: `https://api.anthropic.com/v1/models/${model}`, init: { headers: claudeHeaders(key) } }),
    read(status, body) {
      if (status !== 200) return no(troubleOf(status, body))
      const a = body as ClaudeAnswer | null
      if (a?.stop_reason === 'refusal') return no('declined')
      if (a?.stop_reason !== 'end_turn') return no('other')
      return found(a.content?.filter(c => c.type === 'text').map(c => c.text).join(''))
    },
  },
  openai: {
    name: 'OpenAI',
    keyPage: 'https://platform.openai.com/api-keys',
    models: [
      { id: 'gpt-6.3-astra', name: 'GPT-6.3 Astra', input: 8, output: 40 },
      { id: 'gpt-6.2-sol', name: 'GPT-6.2 Sol', input: 2, output: 10 },
      { id: 'gpt-6-luna', name: 'GPT-6 Luna', input: 0.1, output: 0.5 },
    ],
    ask: q => post('https://api.openai.com/v1/responses', { authorization: `Bearer ${q.key}` }, {
      model: q.model,
      max_output_tokens: MOST_TOKENS,
      store: false,
      reasoning: { effort: 'low' },
      instructions: q.system,
      input: q.messages.map(m => ({ role: m.from === 'ai' ? 'assistant' : 'user', content: m.text })),
      text: { format: { type: 'json_schema', name: 'answer', strict: true, schema: q.schema } },
    }),
    check: (key, model) => ({ url: `https://api.openai.com/v1/models/${model}`, init: { headers: { authorization: `Bearer ${key}` } } }),
    read(status, body) {
      if (status !== 200) return no(troubleOf(status, body))
      const a = body as OpenAiAnswer | null
      const parts = a?.output?.filter(o => o.type === 'message').flatMap(o => o.content ?? []) ?? []
      if (parts.some(p => p.type === 'refusal')) return no('declined')
      if (a?.status !== 'completed') return no('other')
      return found(parts.filter(p => p.type === 'output_text').map(p => p.text).join(''))
    },
  },
  gemini: {
    name: 'Gemini',
    keyPage: 'https://aistudio.google.com/apikeys',
    models: [
      { id: 'gemini-3.8-flash', name: '3.8 Flash', input: 1.5, output: 7.5 },
      { id: 'gemini-3.5-flash-lite', name: '3.5 Flash-Lite', input: 0.3, output: 2.5 },
    ],
    ask: q => post(`${GEMINI}${q.model}:generateContent`, { 'x-goog-api-key': q.key }, {
      systemInstruction: { parts: [{ text: q.system }] },
      contents: q.messages.map(m => ({ role: m.from === 'ai' ? 'model' : 'user', parts: [{ text: m.text }] })),
      generationConfig: { maxOutputTokens: MOST_TOKENS, responseMimeType: 'application/json', responseJsonSchema: q.schema, thinkingConfig: { thinkingLevel: 'LOW' } },
    }),
    check: (key, model) => ({ url: `${GEMINI}${model}`, init: { headers: { 'x-goog-api-key': key } } }),
    read(status, body) {
      if (status !== 200) return no(troubleOf(status, body))
      const a = body as GeminiAnswer | null
      const first = a?.candidates?.[0]
      if (a?.promptFeedback?.blockReason || /SAFETY|PROHIBITED|BLOCKLIST|SPII/.test(first?.finishReason ?? '')) return no('declined')
      if (first?.finishReason !== 'STOP') return no('other')
      return found(first.content?.parts?.filter(p => !p.thought).map(p => p.text ?? '').join(''))
    },
  },
}

/** A rough price of one talk, in dollars: about 10,000 tokens read and 2,000 written. */
export const talkCost = (m: Model) => (m.input * 10_000 + m.output * 2_000) / 1_000_000
