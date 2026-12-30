import type { Letters } from '../../../../content/course.ts'
import { withMore, type LessonPack } from '../../../../content/native.ts'
import { englishLetterStrings, englishStrings } from '../../../english-strings.ts'
import { S } from '../../strings.ts'
import { CALLS as FIRST_CALLS } from './calls.ts'
import { MORE } from './more-calls.ts'

export { PACKS } from './blocks.ts'
export const CALLS = withMore(FIRST_CALLS, MORE)
export { ENGLISH_SCRIPT_STRINGS as SCRIPT_STRINGS } from '../../../english-strings.ts'

export const STRINGS = englishStrings('Ukrainian', {
  appName: 'Everyday Ukrainian',
  callRepeat: S.callRepeat,
  levels: ['Everyday life', 'What happened', 'People and places', 'Plans and advice', 'Opinions'],
  tenses: { present: 'Present', past: 'Past', future: 'Future', imperative: 'Imperative' },
  voiceCredit: 'The voices are artificial, spoken by Pokka (Apache 2.0). Woman: OpenTTS Ukrainian by Yehor Smoliakov (Apache 2.0). Man: a copy of a donated voice.',
})
export const LETTER_STRINGS: Letters['strings'] = {
  ...englishLetterStrings({
    alphabet: 'Alphabet',
    start: 'Start with the alphabet',
    canRead: 'Can you read Ukrainian letters?',
    canReadHelp: 'If not, we’ll start with them: five short lessons. You can come back to them at any time.',
  }),
  askSound: 'What sound does this letter make?',
  lesson: (n, of) => `Continue the alphabet: lesson ${n} of ${of}`,
}
export const LESSONS: LessonPack[] = [
  {
    title: 'Friendly letters',
    intro: 'They look like ours and sound almost the same. Unlike in English, every vowel is always read clearly, stressed or not.',
    letters: [['‘a’ in ‘father’, but shorter', 'author'], ['‘k’ in ‘sky’', 'cocoa'], ['‘m’ in ‘map’', 'mum'], ['‘o’ in ‘more’, but shorter', 'eye'], ['‘t’ in ‘stop’', 'dad'], ['‘e’ in ‘bed’', 'metre'], ['‘ee’ in ‘see’', 'cat']],
  },
  {
    title: 'False friends',
    intro: 'You know the shapes, but here they sound different. These are the ones that trick you most: *Н* is an ‘n’ and *Р* is an ‘r’.',
    letters: [['‘v’ in ‘van’, or ‘w’ at the end', 'water'], ['‘n’ in ‘no’', 'nose'], ['a rolled ‘r’', 'hand, arm'], ['‘s’ in ‘sun’', 'juice'], ['‘oo’ in ‘moon’', 'ear'], ['‘ch’ in Scottish ‘loch’', 'bread'], ['‘i’ in ‘bit’', 'we']],
  },
  {
    title: 'New letters',
    intro: 'The shapes are new, the sounds aren’t. Only *Г* is different: an English ‘h’, but with your voice.',
    letters: [['‘b’ in ‘bag’', 'brother'], ['‘h’ in ‘behind’, with your voice', 'mountain'], ['‘d’ in ‘dog’', 'house, home'], ['‘z’ in ‘zoo’', 'tooth'], ['‘l’ in ‘full’', 'lamp'], ['‘p’ in ‘spot’', 'park'], ['‘f’ in ‘fun’', 'photo']],
  },
  {
    title: 'Sh, ch and company',
    intro: 'English has all of these sounds, but often needs two letters for them. Here one is enough.',
    letters: [['‘g’ in ‘go’', 'button'], ['‘s’ in ‘measure’', 'woman'], ['‘sh’ in ‘shop’', 'school'], ['‘ch’ in ‘chip’', 'tea'], ['‘shch’ in ‘fresh cheese’', 'beetroot soup'], ['‘ts’ in ‘cats’', 'sugar'], ['‘y’ in ‘boy’', 'tea']],
  },
  {
    title: 'Vowels with a y, and the soft sign',
    intro: 'These vowels begin with a ‘y’. The sign *ь* has no sound: it softens the consonant before it, so *нь* is like ‘ny’ in ‘canyon’. The apostrophe (*’*) does the opposite: it keeps the consonant apart from the ‘y’, as in *ім’я́*.',
    letters: [['‘ye’ in ‘yes’', 'euro'], ['‘yee’ in ‘yeast’', 'food'], ['‘yu’ in ‘Yukon’', 'young man'], ['‘ya’ in ‘yard’', 'apple'], ['no sound: нь = ny', 'day']],
  },
]
const meanings = `пи́ти=drink; зна́ти=know; розумі́ти=understand; вивча́ти=study, learn; жи́ти=live; зва́ти=call, name; люби́ти=like, love; купува́ти=buy; коштува́ти=cost; шука́ти=look for; ма́ти=have; хоті́ти=want; іти́=go (on foot); чека́ти=wait; бу́ти=be; роби́ти=do, make; ба́чити=see; говори́ти=speak; ду́мати=think; спа́ти=sleep; чита́ти=read; диви́тися=watch, look; ї́сти=eat; готува́ти=cook, prepare; рі́зати=cut; ми́ти=wash; працюва́ти=work; писа́ти=write; почина́ти=start; закі́нчувати=finish; допомага́ти=help; відпочива́ти=rest; болі́ти=hurt; могти́=can, be able to; гра́ти=play; гуля́ти=go for a walk; слу́хати=listen; бі́гати=run; пла́вати=swim; сиді́ти=be sitting; вмі́ти=know how to; пам’ята́ти=remember; ї́хати=go by transport (now); ї́здити=go by transport (regularly); ходи́ти=walk, go (regularly); леті́ти=fly; поверта́тися=come back; знахо́дитися=be located; відчиня́ти=open; зачиня́ти=close; стоя́ти=stand; лежа́ти=lie, be lying; носи́ти=wear, carry; мі́ряти=try on, measure; святкува́ти=celebrate; дарува́ти=give (a present); подарува́ти=give (a present, once); запро́шувати=invite; співа́ти=sing; танцюва́ти=dance; зроби́ти=do, make (and finish); купи́ти=buy (once); прийти́=come, arrive (on foot); планува́ти=plan; зустрі́тися=meet up; піти́=go, leave (on foot); пої́хати=go, leave (by transport); сказа́ти=say; всти́гнути=have time, make it in time; сіда́ти=sit down; бра́ти=take; взя́ти=take (once); да́ти=give; дава́ти=give (regularly); кла́сти=put; принести́=bring; показа́ти=show; спро́бувати=try, taste; залиша́тися=stay; запо́внити=fill in; підписа́ти=sign; отри́мати=receive; плати́ти=pay; му́сити=have to; дзвони́ти=phone; відповіда́ти=answer; надісла́ти=send; вмика́ти=switch on; вимика́ти=switch off; забу́ти=forget; чу́ти=hear; ра́дити=advise; ви́рішити=decide, solve; намага́тися=try, make an effort; зміни́ти=change; пита́ти=ask; боя́тися=be afraid; вважа́ти=consider, think; пого́джуватися=agree; ві́рити=believe; здава́тися=seem; поясни́ти=explain; ста́тися=happen; повідомля́ти=report, inform; допомогти́=help (once); захища́ти=protect, defend; коха́ти=love (a partner); сумува́ти=miss, be sad; раді́ти=be glad; пла́кати=cry; смія́тися=laugh; се́рдитися=be angry; сподіва́тися=hope; мрі́яти=dream; відчува́ти=feel; берегти́=take care of, save; рости́=grow; збира́ти=gather, pick; руйнува́ти=destroy; розповіда́ти=tell; народи́тися=be born; ви́рости=grow up; закі́нчитися=end`
export const VERBS = Object.fromEntries(meanings.split('; ').map(v => v.split('=') as [string, string]))
