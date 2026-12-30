import type { AnswerRules } from '../../content/course.ts'

/** Contractions that can only mean one thing. *'s* and *'d* have two meanings each, so they stay. */
const FULL: [RegExp, string][] = [
  [/\bcan’t\b|\bcannot\b/g, 'can not'], [/\bwon’t\b/g, 'will not'], [/\bshan’t\b/g, 'shall not'], [/n’t\b/g, ' not'],
  [/\bi’m\b/g, 'i am'], [/’re\b/g, ' are'], [/’ll\b/g, ' will'], [/’ve\b/g, ' have'],
]
export const answers: AnswerRules = {
  // Words are taught bare, so an article or *to* before one is not a mistake.
  plain: s => FULL.reduce((text, [short, full]) => text.replace(short, full), s.normalize('NFC').toLowerCase().replace(/['ʼ‘`´]/g, '’'))
    .replace(/^\s*(?:to|the|an?)\s+(?=\S)/, ''),
}
