import type { Letters } from '../../../../content/course.ts'
import { withMore, type LessonPack } from '../../../../content/native.ts'
import { englishLetterStrings, englishStrings } from '../../../english-strings.ts'
import { S } from '../../strings.ts'
import { CALLS as FIRST_CALLS } from './calls.ts'
import { MORE } from './more-calls.ts'

export { PACKS } from './blocks.ts'
export const CALLS = withMore(FIRST_CALLS, MORE)

export const STRINGS = englishStrings('Portuguese', {
  callRepeat: S.callRepeat,
  levels: ['Everyday life', 'What happened', 'How it used to be', 'Plans and advice', 'Opinions'],
  tenses: { present: 'Present', preterite: 'Past, completed', imperfect: 'Past, ongoing', future: 'Future', conditional: 'Conditional (would)', presentSubjunctive: 'Present subjunctive', pluperfect: 'Past perfect (tinha feito)', presentPerfect: 'Lately (tenho feito)', personalInfinitive: 'Personal infinitive (para fazermos)', futureSubjunctive: 'Future subjunctive (quando for)', imperfectSubjunctive: 'Past subjunctive (se fosse)' },
  voiceCredit: 'Voices: words and conversations are spoken by Pokka (Apache 2.0), which reproduces two donated voices. Calls: ‘tiny-voca PT-PT’ by joserui (Apache 2.0), ‘voice3’ and ‘voice4’ by TigreGotico (CC BY-NC 4.0) and ‘tugão’ by Piper (CC0).',
})
export const LETTER_STRINGS: Letters['strings'] = englishLetterStrings({
  alphabet: 'Letters and sounds',
  start: 'Start with letters and sounds',
  canRead: 'Can you read Portuguese?',
  canReadHelp: 'For example, do you know how *ão*, *lh*, *nh* and *ç* sound? If not, we’ll start with five short lessons. You can come back to them at any time.',
})
export const LESSONS: LessonPack[] = [
  {
    title: 'Vowels',
    intro: 'In Portugal, unstressed vowels are swallowed: they become very short or vanish. A mark above a letter shows the stress.',
    letters: [['‘a’ in ‘father’; unstressed, like ‘a’ in ‘about’', 'house', 'KAH-zuh'], ['almost silent at the end of a word', 'night', 'noyt'], ['open ‘e’ in ‘bed’, stressed', 'coffee', 'kuh-FEH'], ['closed ‘e’, close to ‘ay’ cut short', 'month', 'mesh'], ['‘oo’ at the end of a word', 'cat', 'GAH-too'], ['open ‘o’ in ‘hot’, stressed', 'grandmother', 'uh-VO']],
  },
  {
    title: 'Sounds through the nose',
    intro: 'The air goes out through your nose, and a final *m* is not heard on its own: your lips don’t close. The (n) in brackets shows that nasal colour.',
    letters: [['nasal ‘uh’', 'wool', 'luh(n)'], ['nasal ‘ow’ in ‘now’', 'bread', 'pow(n)'], ['nasal ‘oy’ in ‘boy’', 'puts', 'poy(n)'], ['nasal ‘ay’ in ‘day’', 'well', 'bay(n)'], ['nasal ‘ee’', 'yes', 'see(n)'], ['nasal ‘oo’', 'one', 'oo(n)']],
  },
  {
    title: 'Two letters, one sound',
    intro: 'These always sound the same. And *h* at the start of a word is never heard.',
    letters: [['always ‘s’', 'square', 'PRAH-suh'], ['‘sh’ in ‘shop’', 'key', 'shahv'], ['‘lli’ in ‘million’', 'son', 'FEE-lyoo'], ['‘ny’ in ‘canyon’', 'wine', 'VEE-nyoo'], ['silent', 'hour', 'O-ruh'], ['‘k’, without a ‘w’ sound', 'cheese', 'KAY-zhoo'], ['hard ‘g’ in ‘get’', 'guide', 'GHEE-uh']],
  },
  {
    title: 'S, Z and X',
    intro: 'The same *s* changes with its neighbours. It’s what gives the Portuguese of Portugal its ‘sh’ sound.',
    letters: [['‘s’ at the start of a word', 'sun', 'sol'], ['‘z’ between vowels', 'table', 'MEH-zuh'], ['‘s’ between vowels', 'that', 'EE-soo'], ['‘sh’ at the end of a word', 'two', 'doysh'], ['‘sh’ at the end of a word', 'light', 'loosh'], ['mostly ‘sh’', 'box, till', 'KYE-shuh']],
  },
  {
    title: 'J, G and two kinds of R',
    intro: 'Before *e* and *i*, *g* sounds like the ‘s’ in ‘measure’. And in the north, *v* often sounds like ‘b’: *vinho* becomes ‘BEE-nyoo’.',
    letters: [['‘s’ in ‘measure’', 'already', 'zhah'], ['‘s’ in ‘measure’', 'ice', 'ZHEH-loo'], ['a single tap of the tongue', 'expensive', 'KAH-roo'], ['strong, from the throat; often rolled in the north', 'car', 'KAH-rroo'], ['at the start of a word, as strong as rr', 'street', 'RROO-uh']],
  },
]
const meanings = `ser=be (who, what kind); estar=be (where, in what state); ficar=stay; become; be located; ter=have; ir=go; vir=come; fazer=do, make; dizer=say, tell; trazer=bring; pôr=put; poder=can, be able to; querer=want; saber=know (facts), know how to; ver=see, watch; dar=give; pagar=pay; tomar=have (food, drink), take; beber=drink; provar=taste; try on; gostar=like; dividir=divide, share; falar=speak; comer=eat; abrir=open; conhecer=know (people, places); morar=live (somewhere); ajudar=help; mudar=change; move house; emprestar=lend; acabar=finish; marcar=book, arrange; score (a goal); atrasar=delay; atrasar-se: be late; gastar=spend; experimentar=try, try on; pedir=ask for, order; ouvir=hear, listen; ler=read; sair=go out, leave; conseguir=manage to, be able to; trocar=swap, exchange; arranjar=fix; get hold of; limpar=clean; pendurar=hang; partir=break; depart; ligar=switch on; phone; desligar=switch off; acordar=wake up; chegar=arrive; encontrar=find; meet; conversar=chat; passear=go for a walk; dançar=dance; descansar=rest; alugar=rent; perder=lose; miss (a bus); viajar=travel; conduzir=drive; apanhar=catch; voltar=return; cortar=cut; ferver=boil; mexer=stir; touch, move; juntar=add; gather; cozinhar=cook; assar=roast; tossir=cough; sentir=feel; melhorar=improve, get better; aleijar=injure; aleijar-se: hurt oneself; cair=fall; respirar=breathe; levantar=lift; levantar-se: get up; sentar=seat; sentar-se: sit down; molhar=wet; molhar-se: get wet; deitar=lay; pour; deitar-se: lie down; vestir=put on; vestir-se: get dressed; nadar=swim; brincar=play; joke; crescer=grow; lembrar=remind; lembrar-se: remember; esquecer=forget; contar=tell; count; chorar=cry; convidar=invite; combinar=arrange; confiar=trust; rir=laugh; mentir=lie; apresentar=introduce, present; acontecer=happen; namorar=go out with (a partner); gritar=shout; adivinhar=guess; fugir=run away; descobrir=find out, discover; agradecer=thank; esperar=wait; hope; repetir=repeat; explicar=explain; desculpar=excuse; baixar=lower, turn down; amar=love; preocupar=worry (someone); preocupar-se: be worried; zangar=make angry; zangar-se: get angry; abraçar=hug; acalmar=calm; acalmar-se: calm down; odiar=hate; reservar=reserve, book; aproveitar=make the most of; adiar=postpone; desmarcar=cancel (an appointment); decidir=decide; aparecer=appear, turn up; celebrar=celebrate; cantar=sing; tocar=play (an instrument); touch; ring; enfeitar=decorate; durar=last; desfilar=parade; virar=turn; seguir=follow, go on; atravessar=cross; subir=go up; descer=go down; estacionar=park; preencher=fill in; assinar=sign; entregar=hand in, deliver; renovar=renew; enviar=send; faltar=be missing; aconselhar=advise; evitar=avoid; dever=should, must; owe; escolher=choose; tentar=try, attempt; desistir=give up; ganhar=win; earn; jogar=play (a game); treinar=train; empatar=draw (a match); correr=run; go (well, badly); apoiar=support; achar=think, reckon; find; concordar=agree; discutir=argue; discuss; votar=vote; proibir=forbid; criticar=criticise; acreditar=believe; duvidar=doubt; sonhar=dream; desejar=wish; crer=believe, suppose; admitir=admit; discordar=disagree; convencer=convince; defender=defend, argue for; insistir=insist; interromper=interrupt; brindar=toast; servir=serve; fit; aguentar=bear, hold out; despedir=dismiss; despedir-se: say goodbye; exagerar=exaggerate, overdo; partilhar=share`
/** A meaning may itself contain a semicolon: a new verb starts only where an equals sign follows. */
export const VERBS = Object.fromEntries(meanings.split(/; (?=[^;=]+=)/).map(v => v.split('=') as [string, string]))
