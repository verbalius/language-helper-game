/** These have endings of their own. */
const SIMPLE = ['present', 'preterite', 'imperfect', 'future', 'conditional', 'presentSubjunctive'] as const
type Simple = (typeof SIMPLE)[number]
/** These are made from other forms: the preterite, the infinitive or the participle. */
const DERIVED = ['pluperfect', 'presentPerfect', 'personalInfinitive', 'futureSubjunctive', 'imperfectSubjunctive'] as const
type Derived = (typeof DERIVED)[number]
export const TENSES = [...SIMPLE, ...DERIVED] as const
export type Tense = (typeof TENSES)[number]
export type Forms = [eu: string, tu: string, ele: string, nos: string, eles: string]
export type Verb = { inf: string; meaning: string; irregular: Partial<Record<Simple, Forms>>; imperativeTu?: string }

type Group = 'ar' | 'er' | 'ir'
const ER_IMPERFECT: Forms = ['ia', 'ias', 'ia', 'íamos', 'iam']
const FUTURE: Forms = ['ei', 'ás', 'á', 'emos', 'ão']
const A_ENDINGS: Forms = ['a', 'as', 'a', 'amos', 'am']

const ENDINGS: Record<Exclude<Simple, 'future' | 'conditional'>, Record<Group, Forms>> = {
  present: {
    ar: ['o', 'as', 'a', 'amos', 'am'],
    er: ['o', 'es', 'e', 'emos', 'em'],
    ir: ['o', 'es', 'e', 'imos', 'em'],
  },
  preterite: {
    ar: ['ei', 'aste', 'ou', 'ámos', 'aram'],
    er: ['i', 'este', 'eu', 'emos', 'eram'],
    ir: ['i', 'iste', 'iu', 'imos', 'iram'],
  },
  imperfect: { ar: ['ava', 'avas', 'ava', 'ávamos', 'avam'], er: ER_IMPERFECT, ir: ER_IMPERFECT },
  presentSubjunctive: { ar: ['e', 'es', 'e', 'emos', 'em'], er: A_ENDINGS, ir: A_ENDINGS },
}

export const attach = (stem: string, endings: Forms) => endings.map(e => stem + e) as Forms
export const futureFrom = (stem: string) => attach(stem, FUTURE)
export const conditionalFrom = (stem: string) => attach(stem, ER_IMPERFECT)
export const subjunctiveA = (stem: string) => attach(stem, A_ENDINGS)
export const subjunctiveE = (stem: string) => attach(stem, ENDINGS.presentSubjunctive.ar)

function regular(inf: string, tense: Simple): Forms | null {
  const group = inf.slice(-2)
  if (group !== 'ar' && group !== 'er' && group !== 'ir') return null
  if (tense === 'future') return futureFrom(inf)
  if (tense === 'conditional') return conditionalFrom(inf)
  return attach(inf.slice(0, -2), ENDINGS[tense][group])
}

const PARTICIPLES: Record<string, string> = {
  vir: 'vindo', fazer: 'feito', dizer: 'dito', pôr: 'posto', ver: 'visto', abrir: 'aberto', descobrir: 'descoberto', escrever: 'escrito',
  pagar: 'pago', gastar: 'gasto', ganhar: 'ganho',
}
const regularParticiple = (inf: string) => inf.slice(0, -2) + (inf.endsWith('ar') ? 'ado' : /([ao]|[^gq]u)ir$/.test(inf) ? 'ído' : 'ido')
export const participle = (inf: string) => PARTICIPLES[inf] ?? regularParticiple(inf)
/** Said as well as the short form. */
const BOTH = ['pagar', 'gastar', 'ganhar']

const HAD: Forms = ['tinha', 'tinhas', 'tinha', 'tínhamos', 'tinham']
const HAVE: Forms = ['tenho', 'tens', 'tem', 'temos', 'têm']
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC')
/** *fizer, fizeres…*, *sair, saíres…*: the accent stays only where the stress would move. */
const onR = (stem: string, alone = plain(stem)): Forms => [alone, `${stem}es`, alone, `${plain(stem)}mos`, `${stem}em`]
/** From *fizeram*: *fizesse*. In *nós* the vowel is open in the strong pasts (*fizéssemos*) and closed in the others (*comêssemos*). */
function onSse(they: string, strong: boolean): Forms {
  const stem = they.slice(0, -3)
  const vowel = stem.at(-1)!
  const us = stem.slice(0, -1) + ({ a: 'á', e: strong ? 'é' : 'ê', i: 'í', o: 'ô' }[vowel] ?? vowel)
  return [`${stem}sse`, `${stem}sses`, `${stem}sse`, `${us}ssemos`, `${stem}ssem`]
}
function derived(verb: Verb, tense: Derived): { form: string; irregular: boolean; alts?: string[] }[] {
  const { inf } = verb
  if (tense === 'pluperfect' || tense === 'presentPerfect') {
    const irregular = inf in PARTICIPLES
    return (tense === 'pluperfect' ? HAD : HAVE).map(ter =>
      ({ form: `${ter} ${participle(inf)}`, irregular, ...(BOTH.includes(inf) && { alts: [`${ter} ${regularParticiple(inf)}`] }) }))
  }
  if (tense === 'personalInfinitive') return onR(inf.endsWith('air') ? `${inf.slice(0, -2)}ír` : plain(inf), inf).map(form => ({ form, irregular: false }))
  const they = conjugate(verb, 'preterite')[4]!
  const forms = tense === 'futureSubjunctive' ? onR(they.form.slice(0, -2)) : onSse(they.form, they.irregular)
  return forms.map(form => ({ form, irregular: they.irregular }))
}

export function conjugate(verb: Verb, tense: Tense): { form: string; irregular: boolean; alts?: string[] }[] {
  if (tense === 'pluperfect' || tense === 'presentPerfect' || tense === 'personalInfinitive' || tense === 'futureSubjunctive' || tense === 'imperfectSubjunctive') return derived(verb, tense)
  const pattern = regular(verb.inf, tense)
  const forms = verb.irregular[tense] ?? pattern
  if (!forms) throw new Error(`${verb.inf}: no regular pattern, ${tense} must be given`)
  return forms.map((form, i) => ({ form, irregular: form !== pattern?.[i] }))
}

export function imperative(verb: Verb): { tu: string; voce: string; voces: string; naoTu: string } {
  const present = conjugate(verb, 'present').map(f => f.form)
  const subj = conjugate(verb, 'presentSubjunctive').map(f => f.form)
  return { tu: verb.imperativeTu ?? present[2]!, voce: subj[2]!, voces: subj[4]!, naoTu: subj[1]! }
}

export const isIrregular = (verb: Verb) => SIMPLE.some(t => conjugate(verb, t).some(f => f.irregular))

export function allForms(verbs: Verb[]): Set<string> {
  const out = new Set<string>()
  for (const v of verbs) {
    out.add(v.inf)
    out.add(participle(v.inf))
    for (const t of TENSES) for (const { form } of conjugate(v, t)) if (!form.includes(' ')) out.add(form)
    for (const form of Object.values(imperative(v))) out.add(form)
  }
  return out
}
