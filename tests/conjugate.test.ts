import { expect, test } from 'vitest'
import { VERBS } from '../src/courses/pt/verbs.ts'
import { allForms, conjugate, imperative, type Tense } from '../src/courses/pt/conjugate.ts'

const verb = (inf: string) => VERBS.find(v => v.inf === inf)!
const f = (inf: string, tense: Tense) => conjugate(verb(inf), tense).map(x => x.form)

test('regular patterns', () => {
  expect(f('falar', 'preterite')).toEqual(['falei', 'falaste', 'falou', 'falámos', 'falaram'])
  expect(f('comer', 'present')).toEqual(['como', 'comes', 'come', 'comemos', 'comem'])
  expect(f('abrir', 'present')).toEqual(['abro', 'abres', 'abre', 'abrimos', 'abrem'])
  expect(f('abrir', 'imperfect')).toEqual(['abria', 'abrias', 'abria', 'abríamos', 'abriam'])
  expect(f('falar', 'imperfect')).toEqual(['falava', 'falavas', 'falava', 'falávamos', 'falavam'])
  expect(f('falar', 'future')).toEqual(['falarei', 'falarás', 'falará', 'falaremos', 'falarão'])
  expect(f('falar', 'presentSubjunctive')).toEqual(['fale', 'fales', 'fale', 'falemos', 'falem'])
  expect(f('comer', 'presentSubjunctive')).toEqual(['coma', 'comas', 'coma', 'comamos', 'comam'])
})
test('irregular forms', () => {
  expect(f('fazer', 'preterite')).toEqual(['fiz', 'fizeste', 'fez', 'fizemos', 'fizeram'])
  expect(f('fazer', 'conditional')).toEqual(['faria', 'farias', 'faria', 'faríamos', 'fariam'])
  expect(f('pôr', 'present')).toEqual(['ponho', 'pões', 'põe', 'pomos', 'põem'])
  expect(f('ser', 'preterite')).toEqual(f('ir', 'preterite'))
})
test('marks only the forms that break the pattern', () => {
  expect(conjugate(verb('ficar'), 'preterite').map(x => x.irregular)).toEqual([true, false, false, false, false])
  expect(conjugate(verb('falar'), 'present').some(x => x.irregular)).toBe(false)
})
test('commands', () => {
  expect(imperative(verb('ser')).tu).toBe('sê')
  expect(imperative(verb('dizer'))).toEqual({ tu: 'diz', voce: 'diga', voces: 'digam', naoTu: 'digas' })
  expect(imperative(verb('falar'))).toEqual({ tu: 'fala', voce: 'fale', voces: 'falem', naoTu: 'fales' })
})
test('a verb without a regular pattern must supply every tense', () => {
  expect(() => conjugate({ inf: 'compor', meaning: 'x', irregular: {} }, 'present')).toThrow('compor')
})
test('allForms includes infinitives, tenses and commands', () => {
  const forms = allForms(VERBS)
  for (const w of ['falar', 'falámos', 'falamos', 'diz', 'sê']) expect(forms.has(w)).toBe(true)
})
