export const TENSES = ['present', 'preterite', 'imperfect', 'future', 'conditional', 'presentSubjunctive'] as const
export type Tense = (typeof TENSES)[number]
export type Forms = [eu: string, tu: string, ele: string, nos: string, eles: string]
export type Verb = { inf: string; meaning: string; irregular: Partial<Record<Tense, Forms>>; imperativeTu?: string }

type Group = 'ar' | 'er' | 'ir'
const ER_IMPERFECT: Forms = ['ia', 'ias', 'ia', 'íamos', 'iam']
const FUTURE: Forms = ['ei', 'ás', 'á', 'emos', 'ão']
const A_ENDINGS: Forms = ['a', 'as', 'a', 'amos', 'am']

const ENDINGS: Record<Exclude<Tense, 'future' | 'conditional'>, Record<Group, Forms>> = {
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

function regular(inf: string, tense: Tense): Forms | null {
  const group = inf.slice(-2)
  if (group !== 'ar' && group !== 'er' && group !== 'ir') return null
  if (tense === 'future') return futureFrom(inf)
  if (tense === 'conditional') return conditionalFrom(inf)
  return attach(inf.slice(0, -2), ENDINGS[tense][group])
}

export function conjugate(verb: Verb, tense: Tense): { form: string; irregular: boolean }[] {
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

export const isIrregular = (verb: Verb) => TENSES.some(t => conjugate(verb, t).some(f => f.irregular))

export function allForms(verbs: Verb[]): Set<string> {
  const out = new Set<string>()
  for (const v of verbs) {
    out.add(v.inf)
    for (const t of TENSES) for (const { form } of conjugate(v, t)) out.add(form)
    for (const form of Object.values(imperative(v))) out.add(form)
  }
  return out
}
