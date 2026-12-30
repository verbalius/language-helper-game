import { expect, test } from 'vitest'
import { checkAnswer } from '../src/core/answer.ts'
import { answers, latin } from '../src/courses/uk/script.ts'
import { infoOf, first, second, verb } from '../src/courses/uk/verbs.ts'
import { VERBS } from '../src/courses/uk/verb-list.ts'
import { LESSONS } from '../src/courses/uk/alphabet.ts'

test('Latin spelling keeps the stress and tells the soft vowels apart', () => {
  expect(latin('Ка́ва')).toBe('Káva')
  expect(latin('я́блуко')).toBe('yábluko')
  expect(latin('моя́')).toBe('moyá')
  expect(latin('дя́кую')).toBe('diákuyu')
  expect(latin('сім’я́')).toBe('simyá')
  expect(latin('Ї́жа, щось, жінка')).toBe('Yízha, shchos, zhinka')
  expect(latin('згода́')).toBe('zghodá')
  expect(latin('Щу́ка')).toBe('Shchúka')
})
test('stress marks and the kind of apostrophe never make an answer wrong', () => {
  const check = (typed: string, expected: string) => checkAnswer(typed, expected, [], new Set(), answers).verdict
  expect(check('кава', 'ка́ва')).toBe('correct')
  expect(check('ка́ва', 'ка́ва')).toBe('correct')
  expect(check("сім'я", 'сім’я́')).toBe('correct')
  expect(check('сімʼя', 'сім’я́')).toBe('correct')
  expect(check('мии', 'мій')).toBe('wrong')
  expect(check('чаи', 'чай')).toBe('accent')
})
test('verbs: present, past by gender, compound and simple future', () => {
  const work = infoOf(second('роби́ти', 'fazer', 'роб', 'роблю́', { pair: 'зроби́ти' }))
  expect(work.table('present').map(r => r.form)).toEqual(['роблю́', 'ро́биш', 'ро́бить', 'ро́бимо', 'ро́бите', 'ро́блять'])
  expect(work.table('past').map(r => r.form)).toEqual(['роби́в', 'роби́ла', 'роби́ло', 'роби́ли'])
  expect(work.table('future')[0]!.form).toBe('бу́ду роби́ти')
  expect(infoOf(verb('бу́ти', 'ser', ['є', 'є', 'є', 'є', 'є', 'є'])).table('future')[0]!.form).toBe('бу́ду')
  const read = infoOf(first('прочита́ти', 'ler (até ao fim)', { perfective: true }))
  expect(read.table('present')).toEqual([])
  expect(read.table('future').map(r => r.form)).toEqual(['прочита́ю', 'прочита́єш', 'прочита́є', 'прочита́ємо', 'прочита́єте', 'прочита́ють'])
})
test('the alphabet has all 33 letters once, each inside its example word', () => {
  const letters = LESSONS.flatMap(l => l.letters)
  expect(letters.map(l => l.letter[0]!.toLowerCase()).sort((a, b) => a.localeCompare(b, 'uk')).join('')).toBe('абвгґдеєжзиіїйклмнопрстуфхцчшщьюя')
  for (const l of letters) expect(l.word.normalize('NFC').toLowerCase()).toContain(l.letter[0]!.toLowerCase())
})
test('punctuation and Latin letters that look Ukrainian never make an answer wrong', () => {
  const check = (typed: string, expected: string) => checkAnswer(typed, expected, [], new Set(), answers).verdict
  expect(check('заходьте будь ласка', 'Захо́дьте, будь ла́ска!')).toBe('correct')
  expect(check('Тихіше їдеш далі будеш', 'Ти́хіше ї́деш – да́лі бу́деш.')).toBe('correct')
  expect(check('кaва', 'ка́ва')).toBe('correct')
  expect(check('будь-ласка', 'будь ла́ска')).toBe('wrong')
})
test('sound variants of the same word are all right', () => {
  const check = (typed: string, expected: string) => checkAnswer(typed, expected, [], new Set(), answers).verdict
  for (const [typed, expected] of [['дивились', 'диви́лися'], ['іду', 'йду'], ['ідете', 'йдете́'], ['я вдома й читаю', 'Я вдо́ма і чита́ю'], ['в мене болить голова', 'У ме́не боли́ть голова́'], ['учора', 'вчо́ра']] as const)
    expect([typed, check(typed, expected)]).toEqual([typed, 'correct'])
  expect(check('щось', 'щось')).toBe('correct')
  expect(check('мій', 'мої')).toBe('wrong')
})
test('verbs in -увати lose -ва-, and forms nobody says are left out', () => {
  expect(VERBS.flatMap(v => v.forms).filter(f => /[ую]\u0301?ваю/.test(f))).toEqual([])
  const hurt = infoOf(VERBS.find(v => v.inf === 'болі́ти')!)
  expect(hurt.table('present').map(r => r.form)).toEqual(['боли́ть', 'боля́ть'])
  expect(hurt.table('future')).toHaveLength(2)
  expect(infoOf(VERBS.find(v => v.inf === 'смія́тися')!).table('present')[1]!.form).toBe('сміє́шся')
})
