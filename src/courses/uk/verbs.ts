import type { VerbInfo, VerbRow } from '../../content/course.ts'

export const TENSES = ['present', 'past', 'future', 'imperative', 'conditional'] as const
type Six = [string, string, string, string, string, string]
type Four = [string, string, string, string]
export type UkVerb = {
  inf: string
  meaning: string
  /** The present of an imperfective verb; the future of a perfective one. Empty where nobody says it. */
  forms: Six
  perfective?: boolean
  past?: Four
  /** To one person (ти), to several or politely (ви). */
  imperative?: [string, string]
  /** The verb of the other aspect. */
  pair?: string
  irregular?: boolean
}
type Extra = Partial<Omit<UkVerb, 'inf' | 'meaning' | 'forms'>>

const PERSONS = ['я', 'ти', 'він, вона́', 'ми', 'ви', 'вони́']
const GENDERS = ['він (я, ти)', 'вона́ (я, ти)', 'воно́', 'вони́ (ми, ви)']
const WILL: Six = ['бу́ду', 'бу́деш', 'бу́де', 'бу́демо', 'бу́дете', 'бу́дуть']
const each = <T extends string[]>(stem: string, endings: T) => endings.map(e => stem + e) as T

/** Like *чита́ти*: the endings follow the infinitive without *-ти*. Not for *-увати*, which loses *-ва-*. */
export const first = (inf: string, meaning: string, extra: Extra = {}): UkVerb =>
  ({ inf, meaning, forms: each(inf.slice(0, -2), ['ю', 'єш', 'є', 'ємо', 'єте', 'ють']), ...extra })

const VOWEL = /[аеиіоуяюєї]/
const stressed = (stem: string) => {
  const at = [...stem].findLastIndex(c => VOWEL.test(c))
  return `${stem.slice(0, at + 1)}\u0301${stem.slice(at + 1)}`
}
/** Like *роби́ти*: stress moves back to the stem after *я*. Labials take an *л*: *лю́блять*. */
export function second(inf: string, meaning: string, stem: string, me: string, extra: Extra = {}): UkVerb {
  const s = stem.includes('\u0301') ? stem : stressed(stem)
  const they = /[бпвмф]$/.test(stem) ? 'лять' : /[жчшщ]$/.test(stem) ? 'ать' : 'ять'
  return { inf, meaning, forms: [me, ...each(s, ['иш', 'ить', 'имо', 'ите', they])] as Six, ...extra }
}
/** Written out in full. */
export const verb = (inf: string, meaning: string, forms: Six, extra: Extra = {}): UkVerb => ({ inf, meaning, forms, irregular: true, ...extra })
/** Adds *-ся*, or *-сь* after a vowel where that is usual. */
export function reflexive(v: UkVerb, inf: string, meaning: string, extra: Extra = {}): UkVerb {
  const [me, you, he, we, all, they] = v.forms
  const add = (s: string) => s && `${s}ся`
  // *вчить* + *ся*, but *сміє́* + *ться*
  const third = /[єе]\u0301?$/.test(he) ? `${he}ться` : add(he)
  const past = (v.past ?? pastOf(v.inf)).map(add) as Four
  return { ...v, inf, meaning, forms: [add(me), add(you), third, add(we), add(all), add(they)], past, imperative: v.imperative && [add(v.imperative[0]), add(v.imperative[1])], pair: undefined, ...extra }
}

const pastOf = (inf: string): Four => each(inf.slice(0, -2), ['в', 'ла', 'ло', 'ли'])
const rows = (persons: string[], forms: string[], irregular = false): VerbRow[] => forms.map((form, i) => ({ person: persons[i]!, form, irregular })).filter(r => r.form)

/** `par` or `pair` introduces the verb of the other aspect. */
export function infoOf(v: UkVerb, pair = 'par'): VerbInfo {
  const past = v.past ?? pastOf(v.inf)
  const future = v.perfective ? v.forms : v.inf === 'бу́ти' ? WILL : WILL.map((w, i) => (v.forms[i] ? `${w} ${v.inf}` : ''))
  /** *чита́тиму*, *диви́тимуся*: one word that means the same as *бу́ду чита́ти*. */
  const self = v.inf.endsWith('ся')
  const short = v.perfective || v.inf === 'бу́ти' ? [] : ['му', 'меш', 'ме', 'мемо', 'мете', 'муть'].map((e, i) => (self ? `${v.inf.slice(0, -2)}${e}${i === 2 ? 'ться' : 'ся'}` : v.inf + e))
  const table = (tense: string): VerbRow[] => {
    if (tense === 'present') return v.perfective ? [] : rows(PERSONS, v.forms, v.irregular)
    if (tense === 'past') return rows(GENDERS, past, v.past !== undefined && !v.inf.endsWith('ся'))
    if (tense === 'future') return rows(PERSONS, future, v.perfective && v.irregular).map(r => ({ ...r, ...(short.length && { alts: [short[PERSONS.indexOf(r.person)]!] }) }))
    if (tense === 'conditional') return rows(GENDERS, past.map(f => f && `${f} ${/[аеиіоуяюєї]\u0301?$/.test(f) ? 'б' : 'би'}`))
    return v.imperative ? rows(['ти', 'ви'], v.imperative) : []
  }
  return {
    inf: v.inf,
    meaning: v.meaning + (v.pair ? ` (${pair}: ${v.pair})` : ''),
    irregular: Boolean(v.irregular),
    forms: new Set([v.inf, ...v.forms, ...past, ...(v.imperative ?? [])].filter(Boolean).map(f => f.replaceAll('\u0301', ''))),
    table,
  }
}
