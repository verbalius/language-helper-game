import type { AnswerRules } from '../../content/course.ts'

const STRESS = '\u0301'
const LETTERS: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: 'ye', ж: 'zh', з: 'z', и: 'y', і: 'i', ї: 'yi', й: 'y', к: 'k', л: 'l', м: 'm',
  н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ь: '', ю: 'yu', я: 'ya', '’': '',
}
/** After a consonant these soften it instead of sounding a *y*. */
const SOFTENING: Record<string, string> = { є: 'ie', ю: 'iu', я: 'ia' }
const CONSONANT = /[бвгґджзклмнпрстфхцчшщ]/

/** The official romanisation, with a *y* also after vowels and with stress marks kept. */
export function latin(text: string): string {
  const letters = [...text.normalize('NFC')]
  let out = ''
  letters.forEach((ch, i) => {
    const low = ch.toLowerCase()
    const before = letters[i - 1]?.toLowerCase() ?? ''
    let to = SOFTENING[low] && CONSONANT.test(before) ? SOFTENING[low]! : LETTERS[low] ?? ch
    if (low === 'г' && before === 'з') to = 'gh'
    out += ch !== low ? to.charAt(0).toUpperCase() + to.slice(1) : to
  })
  return out.normalize('NFC')
}

/** Latin letters that look the same, easily typed by mistake on a keyboard with both alphabets. */
const LOOKALIKES: Record<string, string> = { a: 'а', c: 'с', e: 'е', i: 'і', o: 'о', p: 'р', x: 'х', y: 'у' }

/** Ukrainian swaps these for an easier sound; every variant is right. */
const SAME: [RegExp, string][] = [
  [/(?<=[аеиіоуяюєї])сь(?![а-яіїєґ’])/g, 'ся'],
  [/(?<![а-яіїєґ’])й(?![а-яіїєґ’])/g, 'і'],
  [/(?<![а-яіїєґ’])й(?=[дшт])/g, 'і'],
  [/(?<![а-яіїєґ’])у(?![а-яіїєґ’])/g, 'в'],
  [/(?<![а-яіїєґ’])учора/g, 'вчора'],
]

export const answers: AnswerRules = {
  plain: s => {
    const letters = s.normalize('NFC').toLowerCase().replaceAll(STRESS, '').replace(/['ʼ‘`´]/g, '’').replace(/[aceiopxy]/g, l => LOOKALIKES[l]!)
    return SAME.reduce((text, [variant, usual]) => text.replace(variant, usual), letters)
  },
}
export const unstressed = (s: string) => s.replaceAll(STRESS, '')
