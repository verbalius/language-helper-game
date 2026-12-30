import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(15)

export const b15: Block = {
  id: 15,
  level: 3,
  title: 'Почуття',
  words: [
    word('saudade', 'noun', 'a saudade', 'туга, сум за кимось', 'A saudade é difícil de explicar.', 'Сум за кимось важко пояснити.', { note: 'Найчастіше у множині: *ter saudades de* – «сумувати за».', alts: ['as saudades'] }),
    word('medo', 'noun', 'o medo', 'страх', 'Tens medo de cães?', 'Ти боїшся собак?'),
    word('triste', 'adj', 'triste', 'сумний', 'Porque é que estás triste?', 'Чому ти сумуєш?'),
    word('preocupar-se', 'verb', 'preocupar-se', 'хвилюватися', 'A minha mãe preocupa-se muito.', 'Моя мама дуже хвилюється.'),
    word('sozinho', 'adj', 'sozinho', 'сам, самотній', 'Não gosto de estar sozinho.', 'Я не люблю бути сам.', { alts: ['sozinha'] }),

    word('alegria', 'noun', 'a alegria', 'радість', 'Que alegria ver-te!', 'Яка радість тебе бачити!'),
    word('abraco', 'noun', 'o abraço', 'обійми', 'Dá-me um abraço!', 'Обійми мене!', { note: '*Um abraço* – дружнє прощання в листі чи повідомленні.' }),
    word('abracar', 'verb', 'abraçar', 'обіймати', 'Abraçou-me com força.', 'Він міцно мене обійняв.'),
    word('amar', 'verb', 'amar', 'кохати', 'Amo-te.', 'Я тебе кохаю.', { note: 'Дуже сильне слово. Рідним і друзям частіше кажуть *gosto muito de ti*.' }),
    word('ao-menos', 'adv', 'ao menos', 'принаймні', 'Ao menos disseste a verdade.', 'Принаймні ти сказав правду.', { alts: ['pelo menos'] }),

    word('raiva', 'noun', 'a raiva', 'злість', 'Que raiva!', 'Яка злість бере!'),
    word('zangar-se', 'verb', 'zangar-se', 'сердитися, сваритися', 'Zangou-se comigo.', 'Він на мене розсердився.', { alts: ['chatear-se'] }),
    word('nervoso', 'adj', 'nervoso', 'знервований', 'Fico nervoso antes dos exames.', 'Я нервуюся перед іспитами.', { alts: ['nervosa'] }),
    word('acalmar-se', 'verb', 'acalmar-se', 'заспокоюватися', 'Ela já se acalmou.', 'Вона вже заспокоїлася.'),
    word('apesar', 'other', 'apesar de', 'попри, незважаючи на', 'Apesar de tudo, somos amigos.', 'Попри все, ми друзі.'),

    word('coragem', 'noun', 'a coragem', 'сміливість', 'Não tive coragem de lhe dizer.', 'Мені забракло сміливості йому сказати.'),
    word('tristeza', 'noun', 'a tristeza', 'смуток', 'Senti uma grande tristeza.', 'Я відчув великий смуток.'),
    word('orgulhoso', 'adj', 'orgulhoso', 'гордий', 'Estou orgulhoso de ti.', 'Я тобою пишаюся.', { alts: ['orgulhosa'] }),
    word('odiar', 'verb', 'odiar', 'ненавидіти', 'Odeio levantar-me cedo.', 'Ненавиджу рано вставати.'),
    word('desiludido', 'adj', 'desiludido', 'розчарований', 'Fiquei desiludida contigo.', 'Я в тобі розчарувалася.', { alts: ['desiludida'] }),
  ],
  phrases: [
    phrase('saudades-tuas', 'Tenho saudades tuas.', 'Я за тобою сумую.', 'Quando voltas? Tenho saudades tuas.', 'Коли повернешся? Я за тобою сумую.', { alts: ['Tenho saudades de ti'] }),
    phrase('gosto', 'Gosto muito de ti.', 'Ти мені дуже дорогий.', 'És o meu melhor amigo. Gosto muito de ti.', 'Ти мій найкращий друг. Ти мені дуже дорогий.'),
    phrase('preocupes', 'Não te preocupes!', 'Не хвилюйся!', 'Não te preocupes, eu trato de tudo.', 'Не хвилюйся, я все владнаю.'),
    phrase('passa', 'Isso passa.', 'Це минеться.', 'Estás triste agora, mas isso passa.', 'Зараз тобі сумно, але це минеться.'),
  ],
  saying: saying('vista', 'Longe da vista, longe do coração.', 'З очей геть – із серця геть.', 'Ela mudou de país e acabou tudo. Longe da vista, longe do coração.', 'Вона переїхала до іншої країни, і все закінчилося. З очей геть – із серця геть.'),
  slang: [
    slang('passar-se', 'friendly', 'passar-se', 'казитися, з’їжджати з глузду', 'O chefe passou-se quando viu a conta.', 'Начальник сказився, коли побачив рахунок.'),
    slang('merda', 'vulgar', 'Que merda!', 'От лайно!', 'Perdi as chaves. Que merda!', 'Загубив ключі. От лайно!', { note: 'Поширена лайка. При старших, на роботі та з незнайомцями краще *Que chatice!*' }),
  ],
  grammar: {
    title: 'Де стоять me, te, o, lhe',
    verbs: [],
    body: [
      'У простому реченні займенник стоїть після дієслова через дефіс: *Ele ama-me. Vi-o ontem. Dei-lhe um abraço.*',
      'Він переходить наперед після *não, nunca, já, ainda, também, só*, після *que* та питальних слів: *Não me ama. Acho que o vi. Quem te disse?*',
      '*O, a, os, as* – кого, що; *lhe, lhes* – кому: *Vi-a* – «я її бачив», *Disse-lhe* – «я їй/йому сказав».',
      'Після *-r, -s, -z* приголосна зникає, а займенник стає *lo, la*: *vou vê-lo* (ver + o). Після *-m* чи *-ão* – *no, na*: *comeram-no*.',
      'У Бразилії кажуть *me ama*, але в Португалії з займенника речення не починають.',
    ],
    gaps: [
      gap(1, 'Ela ama-___.', 'me', 'Вона мене кохає.', '«мене»'),
      gap(2, 'Não ___ vi ontem, João.', 'te', 'Я тебе вчора не бачив, Жуане.', '«тебе»'),
      gap(3, 'O Pedro está ali. Vês-___?', 'lo', 'Педру там. Бачиш його?', '«його»', ['o']),
      gap(4, 'Encontrei a Ana e dei-___ um abraço.', 'lhe', 'Я зустрів Ану й обійняв її.', '«їй»'),
      gap(5, 'Quem ___ disse isso, Rita?', 'te', 'Хто тобі це сказав, Ріто?', '«тобі»'),
      gap(6, 'O bolo? Já ___ comi.', 'o', 'Пиріг? Я його вже з’їв.', '«його»'),
      gap(7, 'Vou ajudar-___, meus amigos.', 'vos', 'Я вам допоможу, друзі.', '«вам»'),
      gap(8, 'As chaves? Perdi-___.', 'as', 'Ключі? Я їх загубив.', '«їх»'),
      gap(9, 'Eles nunca ___ ligam, a mim.', 'me', 'Вони мені ніколи не телефонують.', '«мені»'),
      gap(10, 'O filme? Vou vê-___ hoje.', 'lo', 'Фільм? Я подивлюся його сьогодні.', '«його»'),
      gap(11, 'Acho que ela ___ odeia, a nós.', 'nos', 'Гадаю, вона нас ненавидить.', '«нас»'),
      gap(12, 'Os avós ligaram e eu contei-___ tudo.', 'lhes', 'Бабуся й дідусь зателефонували, і я їм усе розповів.', '«їм»'),
    ],
  },
  conversation: [
    them('Que cara é essa? Estás triste?', 'Чого такий вигляд? Тобі сумно?'),
    write('Скажіть, що сумуєте за родиною.', 'Tenho saudades da minha família', 'Tenho saudades da família', 'Sim, tenho saudades da minha família', 'Estou, tenho saudades da minha família', 'Estou com saudades da minha família', 'Sim, tenho saudades da família', 'Estou, tenho saudades da família'),
    them('Eu percebo. Há quanto tempo não os vês?', 'Розумію. Скільки ти їх не бачив?'),
    pick('Скажіть, що не бачили їх рік.', 'Não os vejo há um ano.', 'Não vejo-os há um ano.', 'Não lhes vejo há um ano.'),
    them('Deve ser difícil estar sozinho.', 'Мабуть, важко бути самому.'),
    pick('Скажіть, що принаймні щодня їм телефонуєте.', 'Ao menos ligo-lhes todos os dias.', 'Ao menos ligo-os todos os dias.', 'Ao menos lhes odeio todos os dias.'),
    them('E a tua mãe, preocupa-se?', 'А твоя мама хвилюється?'),
    write('Скажіть: так, але вона мною пишається.', 'Sim, mas está orgulhosa de mim', 'Preocupa-se, mas está orgulhosa de mim', 'Sim, mas ela está orgulhosa de mim', 'Preocupa-se, mas ela está orgulhosa de mim', 'Preocupa, mas está orgulhosa de mim', 'Sim, mas tem orgulho em mim'),
    them('Tem razão! Anda cá, dá-me um abraço.', 'І має рацію! Іди сюди, обійми мене.'),
    pick('Подякуйте й скажіть, що друг вам дорогий.', 'Obrigado. Gosto muito de ti.', 'Obrigado. Gosto muito de lhe.', 'Obrigado. Te gosto muito.'),
  ],
}
