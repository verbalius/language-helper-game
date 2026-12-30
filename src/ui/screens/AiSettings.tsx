import { useState } from 'preact/hooks'
import { checkKey } from '../../ai/ask.ts'
import { loadChoice, saveChoice } from '../../ai/keys.ts'
import { PROVIDERS, talkCost, type Model, type ProviderId } from '../../ai/providers.ts'
import { COURSE } from '../../content/index.ts'
import { sharedPage } from '../components/LanguageSwitch.tsx'
import { Page } from '../components/Page.tsx'
import { S } from '../strings.ts'

const SERVICES = Object.keys(PROVIDERS) as ProviderId[]
const LOCALE = { uk: 'uk', pt: 'pt-PT', en: 'en-GB' }[COURSE.native]
const dollars = (n: number) => new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' }).format(n)
const costOf = (m: Model) => (talkCost(m) < 0.01 ? S.ai.lessThan(dollars(0.01)) : dollars(talkCost(m)))

export function AiSettings() {
  const [saved, setSaved] = useState(loadChoice)
  const [service, setService] = useState<ProviderId>(saved?.service ?? 'claude')
  const [model, setModel] = useState(saved?.model ?? PROVIDERS.claude.models[0]!.id)
  const [key, setKey] = useState('')
  const [checking, setChecking] = useState(false)
  const [message, setMessage] = useState<{ ok: boolean; text: string }>()
  const { name, models, keyPage } = PROVIDERS[service]
  // A saved key belongs to one service, and is never shown again.
  const known = saved?.service === service ? saved.key : ''

  const choose = (s: ProviderId) => {
    setMessage(undefined)
    setService(s)
    setModel(saved?.service === s ? saved.model : PROVIDERS[s].models[0]!.id)
    setKey('')
  }
  const save = async () => {
    const choice = { service, model, key: key.trim() || known }
    setMessage(undefined)
    setChecking(true)
    const trouble = await checkKey(choice)
    setChecking(false)
    if (trouble) return setMessage({ ok: false, text: S.ai.trouble[trouble] })
    if (!saveChoice(choice)) return setMessage({ ok: false, text: S.ai.notStored })
    setSaved(choice)
    setKey('')
    setMessage({ ok: true, text: S.ai.works })
  }
  const remove = () => {
    if (!saveChoice(undefined)) return
    setSaved(undefined)
    setKey('')
    setMessage({ ok: true, text: S.ai.removed })
  }
  return (
    <Page title={S.ai.title}>
      <p>{S.ai.intro}</p>
      <form class="actions" onSubmit={e => { e.preventDefault(); if (!checking && (key.trim() || known)) void save() }}>
        <fieldset class="choice" disabled={checking}>
          <legend>{S.ai.service}</legend>
          {SERVICES.map(s => (
            <label key={s}><input type="radio" name="service" checked={service === s} onChange={() => choose(s)} /><span>{PROVIDERS[s].name}</span></label>
          ))}
        </fieldset>
        {service === 'gemini' && <p class="soft">{S.ai.freeGemini}</p>}
        <label class="setting">
          {S.ai.model}
          <select value={model} disabled={checking} onChange={e => { setModel(e.currentTarget.value); setMessage(undefined) }}>
            {models.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </label>
        <p class="soft">{S.ai.cost(costOf(models.find(m => m.id === model)!))}</p>
        <label class="stack">
          <b>{S.ai.key}</b>
          <input class="search" type="password" value={key} disabled={checking} onInput={e => { setKey(e.currentTarget.value); setMessage(undefined) }} autocomplete="off" spellcheck={false} placeholder={known ? '••••••••••••' : ''} />
        </label>
        {known && !key && <p class="soft">{S.ai.keySaved}</p>}
        <a href={keyPage} target="_blank" rel="noreferrer">{S.ai.getKey(name)}</a>
        {message && <p class={`note ${message.ok ? 'good' : 'bad'}`} role={message.ok ? 'status' : 'alert'}>{message.text}</p>}
        <button class="btn" disabled={checking || !(key.trim() || known)}>{checking ? S.ai.checking : S.ai.save}</button>
        {saved && <a class="btn second" href="#/calls">{S.practiseCalls}</a>}
        {saved && <button type="button" class="btn second" disabled={checking} onClick={remove}>{S.ai.remove}</button>}
      </form>
      <ul class="advice soft">{S.ai.advice.map(a => <li key={a}>{a}</li>)}</ul>
      <p class="soft"><a href={sharedPage('privacy')}>{S.privacy}</a></p>
    </Page>
  )
}
