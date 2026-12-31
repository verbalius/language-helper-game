import { expect, test } from 'vitest'
import { checkContent } from '../scripts/check-content.ts'
import { BLOCKS, COURSE, EXTRAS, GAPS, VERBS } from '../src/content/index.ts'
import { extraDone, extraOpen, visibleTenses } from '../src/core/path.ts'
import { emptyProgress } from '../src/core/progress.ts'
import { introduceGaps } from '../src/core/schedule.ts'
import { extraSession } from '../src/core/session.ts'
import { ROUND, trainable, trainerSession, verbsMet } from '../src/core/trainer.ts'
import { EXTRAS as PT } from '../src/courses/pt/extras.ts'
import { extrasIn } from '../src/content/extra.ts'
import { VERBS as PT_VERBS } from '../src/courses/pt/verbs.ts'
import { conjugate, type Tense } from '../src/courses/pt/conjugate.ts'
import { VERBS as UK_VERBS } from '../src/courses/uk/verb-list.ts'
import { infoOf as ukInfo } from '../src/courses/uk/verbs.ts'
import { VERBS as EN_VERBS } from '../src/courses/en/verb-list.ts'
import { infoOf as enInfo } from '../src/courses/en/verbs.ts'
import { explain } from '../src/core/mistake.ts'
import { seeded } from './fixtures.ts'

const pt = (inf: string, tense: Tense) => conjugate(PT_VERBS.find(v => v.inf === inf)!, tense).map(f => f.form)
const uk = (inf: string) => ukInfo(UK_VERBS.find(v => v.inf === inf)!)
const en = (inf: string) => enInfo(EN_VERBS.find(v => v.inf === inf)!, 'uk')
const finished = (...ids: number[]) => ({ ...emptyProgress(), blocks: Object.fromEntries(ids.map(id => [id, { stepsDone: [], completedAt: '2026-01-01' }])) })

test('Portuguese forms made from the preterite', () => {
  expect(pt('ter', 'futureSubjunctive')).toEqual(['tiver', 'tiveres', 'tiver', 'tivermos', 'tiverem'])
  expect(pt('ser', 'futureSubjunctive')).toEqual(['for', 'fores', 'for', 'formos', 'forem'])
  expect(pt('sair', 'futureSubjunctive')).toEqual(['sair', 'saíres', 'sair', 'sairmos', 'saírem'])
  expect(pt('ver', 'futureSubjunctive')).toEqual(['vir', 'vires', 'vir', 'virmos', 'virem'])
  expect(pt('ser', 'imperfectSubjunctive')).toEqual(['fosse', 'fosses', 'fosse', 'fôssemos', 'fossem'])
  expect(pt('fazer', 'imperfectSubjunctive')[3]).toBe('fizéssemos')
  expect(pt('comer', 'imperfectSubjunctive')[3]).toBe('comêssemos')
  expect(pt('perder', 'imperfectSubjunctive')[3]).toBe('perdêssemos')
  expect(pt('falar', 'imperfectSubjunctive')).toEqual(['falasse', 'falasses', 'falasse', 'falássemos', 'falassem'])
  expect(pt('ficar', 'imperfectSubjunctive')[3]).toBe('ficássemos')
  expect(pt('sair', 'imperfectSubjunctive')).toEqual(['saísse', 'saísses', 'saísse', 'saíssemos', 'saíssem'])
})
test('Portuguese infinitives with a person, and participles', () => {
  expect(pt('pôr', 'personalInfinitive')).toEqual(['pôr', 'pores', 'pôr', 'pormos', 'porem'])
  expect(pt('sair', 'personalInfinitive')).toEqual(['sair', 'saíres', 'sair', 'sairmos', 'saírem'])
  expect(pt('vir', 'personalInfinitive')).toEqual(['vir', 'vires', 'vir', 'virmos', 'virem'])
  expect(pt('fazer', 'pluperfect')).toEqual(['tinha feito', 'tinhas feito', 'tinha feito', 'tínhamos feito', 'tinham feito'])
  expect(['sair', 'cair', 'conseguir', 'ir', 'ter', 'vir', 'rir'].map(v => pt(v, 'presentPerfect')[1])).toEqual(['saído', 'caído', 'conseguido', 'ido', 'tido', 'vindo', 'rido'].map(p => `tens ${p}`))
})
test('Ukrainian: both long futures and the conditional', () => {
  const read = uk('чита́ти')
  expect(read.table('future')[1]).toMatchObject({ form: 'бу́деш чита́ти', alts: ['чита́тимеш'] })
  expect(read.table('conditional').map(r => r.form)).toEqual(['чита́в би', 'чита́ла б', 'чита́ло б', 'чита́ли б'])
  expect(uk('зроби́ти').table('future')[0]).toEqual({ person: 'я', form: 'зроблю́', irregular: false })
})
test('English: past continuous and past perfect', () => {
  expect(en('see').table('pastPerfect')[0]!.form).toBe('had seen')
  expect(en('make').table('pastContinuous').map(r => r.form)).toEqual(['was making', 'were making', 'was making', 'were making', 'were making'])
  expect(en('know').table('pastContinuous')).toEqual([])
  expect(en('rain').table('past').map(r => r.person)).toEqual(['it'])
})
test('extra lessons open after their block and count as done once practised', () => {
  for (const x of EXTRAS) {
    expect(extraOpen(emptyProgress(), x)).toBe(false)
    expect(extraOpen(finished(x.after), x)).toBe(true)
    expect(extraOpen({ ...emptyProgress(), startBlock: x.after + 1 }, x)).toBe(true)
    const practised = introduceGaps(emptyProgress(), extraSession(x).map(e => (e.type === 'gap' ? e.gapId : '')), new Date())
    expect([extraDone(emptyProgress(), x), extraDone(practised, x)]).toEqual([false, true])
    for (const g of x.gaps) expect(GAPS.get(g.id)).toBe(g)
  }
  const last = EXTRAS.filter(x => x.tense).at(-1)!
  expect(visibleTenses(finished(last.after), BLOCKS, EXTRAS)).toContain(last.tense)
  expect(visibleTenses(emptyProgress(), BLOCKS, EXTRAS)).not.toContain(last.tense)
})
test('the content check covers the extra lessons', () => {
  const [good] = extrasIn(PT, ['uk', 'en'], 'uk')
  const check = (extra: typeof good) => checkContent(BLOCKS, VERBS, { complete: false, extras: [extra!] }).filter(p => p.startsWith('x-'))
  expect(check({ ...good!, gaps: [{ ...good!.gaps[0]!, text: 'Sem lacuna.' }] })).toHaveLength(2)
})
test('a round asks for different verbs, evenly in every tense, in a sentence that fits', () => {
  const all = { ...emptyProgress(), startBlock: 26 }
  const random = seeded(3)
  for (let n = 0; n < 200; n++) {
    const round = trainerSession(verbsMet(all, BLOCKS), COURSE.tenses, random)
    expect(round).toHaveLength(ROUND)
    const verbs = round.map(e => {
      if (e.type !== 'verb') throw new Error(e.type)
      const row = VERBS.find(v => v.inf === e.inf)!.table(e.tense)[e.row]!
      expect(row.form.trim()).not.toBe('')
      expect(row.person).toContain(e.who)
      expect(COURSE.trainer.frames[e.tense]!.split('___')).toHaveLength(2)
      expect(COURSE.trainer.frames[e.tense]).toContain('{p}')
      return e.inf
    })
    expect(new Set(verbs).size).toBe(ROUND)
    const used = COURSE.tenses.map(t => round.filter(e => e.type === 'verb' && e.tense === t).length)
    expect(Math.max(...used) - Math.min(...used)).toBeLessThanOrEqual(1)
  }
})
test('a beginner practises only the present', () => {
  const p = emptyProgress()
  const tenses = visibleTenses(p, BLOCKS, EXTRAS)
  expect(tenses).toEqual(['present'])
  expect(trainerSession(verbsMet(p, BLOCKS), tenses, seeded(1))).toHaveLength(ROUND)
  expect(trainable([])).toEqual(['present'])
  expect(trainable(['past'])).toEqual(['past'])
})
test('a mistake is named after the tense that was asked for', () => {
  const language = { verbs: VERBS, tenses: COURSE.tenses, rules: COURSE.answers, meaningOf: () => undefined }
  expect(explain('comemos', ['comermos'], { ...language, tense: 'personalInfinitive' })?.mistake).toMatchObject({ tenses: ['present', 'personalInfinitive'] })
  expect(explain('comermos', ['comerem'], { ...language, tense: 'futureSubjunctive' })?.mistake).toMatchObject({ typed: 'nós', wanted: 'eles, elas, vocês' })
})
