import { expect, test, vi } from 'vitest'
import { honoursVoice, pickVoice, watchDeviceVoice } from '../src/speech/device.ts'

const v = (...langs: string[]) => pickVoice(langs.map(lang => ({ lang, name: lang })))
test('only a European Portuguese voice will do', () => {
  expect(v('en-GB', 'pt-PT')).toBe(1)
  expect(v('pt_PT')).toBe(0)
  expect(v('pt-BR', 'pt-PT')).toBe(1)
  expect(v('pt-BR')).toBe(-1)
  expect(v('pt')).toBe(-1)
  expect(v()).toBe(-1)
})
test('prefers a better version of the voice when one is installed', () => {
  const named = (...names: string[]) => pickVoice(names.map(name => ({ lang: 'pt-PT', name })))
  expect(named('Joana', 'Joana (Enhanced)')).toBe(1)
  expect(named('Joana (Enhanced)', 'Catarina (Premium)')).toBe(1)
  expect(named('Microsoft Helia', 'Microsoft Raquel Online (Natural)')).toBe(1)
  expect(named('Joana', 'Catarina')).toBe(0)
})
test('offered only in browsers known to honour the voice', () => {
  expect(honoursVoice('Mozilla/5.0 (Macintosh) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/161.0.0.0 Safari/537.36')).toBe(true)
  expect(honoursVoice('Mozilla/5.0 (Macintosh; rv:140.0) Gecko/20100101 Firefox/140.0')).toBe(false)
  expect(honoursVoice('Mozilla/5.0 (Macintosh) AppleWebKit/537.36 (KHTML, like Gecko) Claude/20.9 Chrome/159.0 Safari/537.36')).toBe(false)
  expect(honoursVoice('Mozilla/5.0 (Macintosh) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15')).toBe(false)
})

test('a voice that the browser lists late is still found', () => {
  const synth = Object.assign(new EventTarget(), { voices: [] as { lang: string; name: string }[], getVoices() { return this.voices } })
  vi.stubGlobal('speechSynthesis', synth)
  const found: boolean[] = []
  const stop = watchDeviceVoice(has => found.push(has))
  synth.voices = [{ lang: 'pt-PT', name: 'Joana' }]
  synth.dispatchEvent(new Event('voiceschanged'))
  stop()
  synth.dispatchEvent(new Event('voiceschanged'))
  expect(found).toEqual([false, true])
  vi.unstubAllGlobals()
})
