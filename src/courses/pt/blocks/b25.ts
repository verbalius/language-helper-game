import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(25)

export const b25: Block = {
  id: 25,
  level: 5,
  title: 'Вечір із друзями',
  words: [
    word('petisco', 'noun', 'o petisco', 'закуска до випивки', 'Vamos pedir uns petiscos!', 'Замовмо закусок!'),
    word('garrafa', 'noun', 'a garrafa', 'пляшка', 'Abre outra garrafa!', 'Відкрий ще одну пляшку!'),
    word('servir', 'verb', 'servir', 'подавати, наливати', 'Serves-me um copo de vinho?', 'Наллєш мені келих вина?'),
    word('satisfeito', 'adj', 'satisfeito', 'задоволений; ситий', 'Obrigado, já estou satisfeito.', 'Дякую, я вже наївся.', { alts: ['satisfeita'], note: 'Чемніше, ніж *estou cheio*.' }),
    word('finalmente', 'adv', 'finalmente', 'нарешті', 'Finalmente chegaste!', 'Нарешті ти прийшов!'),

    word('companhia', 'noun', 'a companhia', 'товариство, компанія', 'Obrigado pela companhia!', 'Дякую за товариство!'),
    word('piada', 'noun', 'a piada', 'жарт', 'Não percebi a piada.', 'Я не зрозумів жарту.', { note: '*Ter piada* – «бути смішним»: *Isso não tem piada nenhuma!*' }),
    word('partilhar', 'verb', 'partilhar', 'ділитися', 'Partilhamos a sobremesa?', 'Поділимося десертом?'),
    word('caseiro', 'adj', 'caseiro', 'домашній', 'O vinho é caseiro.', 'Вино домашнє.', { alts: ['caseira'] }),
    word('outra-vez', 'adv', 'outra vez', 'знову, ще раз', 'Conta essa outra vez!', 'Розкажи це ще раз!', { alts: ['de novo'] }),

    word('brinde', 'noun', 'o brinde', 'тост', 'Vamos fazer um brinde!', 'Виголосімо тост!'),
    word('brindar', 'verb', 'brindar', 'піднімати келихи', 'Brindemos à amizade!', 'Піднімімо келихи за дружбу!'),
    word('vontade', 'noun', 'a vontade', 'бажання', 'Não tenho vontade de ir embora.', 'Мені не хочеться йти.'),
    word('a-vontade', 'adv', 'à vontade', 'невимушено, як удома', 'Fica à vontade!', 'Почувайся як удома!'),
    word('exagerar', 'verb', 'exagerar', 'перебільшувати, перегинати', 'Ontem exagerei no vinho.', 'Учора я перебрав вина.'),

    word('ressaca', 'noun', 'a ressaca', 'похмілля', 'Estou com uma ressaca…', 'У мене таке похмілля…'),
    word('bebedo', 'adj', 'bêbedo', 'п’яний', 'Ele está um bocado bêbedo.', 'Він трохи п’яний.', { alts: ['bêbado', 'bêbeda'] }),
    word('aguentar', 'verb', 'aguentar', 'витримувати', 'Já não aguento mais!', 'Я більше не витримую!'),
    word('despedir-se', 'verb', 'despedir-se', 'прощатися', 'Saiu sem se despedir.', 'Він пішов, не попрощавшись.'),
    word('inesquecivel', 'adj', 'inesquecível', 'незабутній', 'Foi uma noite inesquecível.', 'Це був незабутній вечір.'),
  ],
  phrases: [
    phrase('serve-te', 'Serve-te à vontade!', 'Пригощайся, не соромся!', 'Há mais petiscos na cozinha. Serve-te à vontade!', 'На кухні є ще закуски. Пригощайся, не соромся!'),
    phrase('repetir', 'Temos de repetir isto!', 'Треба це повторити!', 'Que noite! Temos de repetir isto!', 'Що за вечір! Треба це повторити!'),
    phrase('tarde', 'Já se faz tarde.', 'Уже пізненько.', 'Bom, já se faz tarde. Vou andando.', 'Ну, вже пізненько. Я пішов.', { note: 'М’який спосіб почати прощатися.' }),
    phrase('chega', 'Avisa quando chegares a casa.', 'Напиши, як дійдеш додому.', 'Boa noite! Avisa quando chegares a casa.', 'На добраніч! Напиши, як дійдеш додому.', { note: '*Quando chegares* – особлива форма про майбутнє. Поки що запам’ятайте фразу цілою.' }),
  ],
  saying: saying('amigos', 'Amigos, amigos, negócios à parte.', 'Дружба дружбою, а служба службою.', 'Somos primos, mas quero contrato. Amigos, amigos, negócios à parte.', 'Ми двоюрідні брати, але я хочу договір. Дружба дружбою, а служба службою.'),
  slang: [
    slang('bezana', 'friendly', 'estar com uma bezana', 'бути п’яним як чіп', 'Ontem o Zé estava com uma bezana!', 'Учора Зе був п’яний як чіп!'),
    slang('curtir', 'friendly', 'curtir', 'кайфувати, тягнутися від', 'Curti imenso a noite!', 'Я класно провів вечір!'),
  ],
  grammar: {
    title: 'Усе разом: повторення',
    verbs: [],
    body: [
      'Ви дійшли до останнього блоку! Тут немає нової теми, лише все вивчене впереміш.',
      'Спершу спитайте себе: це факт, спогад, план, порада чи бажання? Від цього залежить час.',
      'Подія, що закінчилася, – *fui, fiz, disse*. Тло чи звичка – *era, fazia, dizia*.',
      'Плани – *vou fazer*. Порада й чемність – *devias, podia, queria*. Бажання й сумнів – *quero que faças, talvez faça*.',
      'І ще: *não me digas, diz-me*. Після *não, que, já* займенник стрибає наперед.',
    ],
    gaps: [
      gap(1, 'Ontem nós ___ jantar com a malta.', 'fomos', 'Учора ми ходили вечеряти з компанією.', 'ir'),
      gap(2, 'Quando ___ pequeno, não gostava de peixe.', 'era', 'Коли я був малим, я не любив риби.', 'ser'),
      gap(3, 'Quero que tu ___ esta história.', 'ouças', 'Хочу, щоб ти почув цю історію.', 'ouvir'),
      gap(4, 'Não ___ digas que já vais embora!', 'me', 'Не кажи мені, що вже йдеш!', '«мені»'),
      gap(5, 'Tu ___ beber mais água.', 'devias', 'Тобі варто пити більше води.', 'dever', ['deverias', 'deves']),
      gap(6, 'Este vinho é melhor do ___ o outro.', 'que', 'Це вино краще за інше.'),
      gap(7, 'Obrigada ___ jantar!', 'pelo', 'Дякую за вечерю!', 'por / para + артикль'),
      gap(8, 'Talvez eles ___ mais tarde.', 'venham', 'Може, вони прийдуть пізніше.', 'vir', ['cheguem']),
      gap(9, 'Nós estávamos a brindar e o copo ___.', 'caiu', 'Ми піднімали келихи, і склянка впала.', 'cair'),
      gap(10, 'A malta está a ___ na sala.', 'dançar', 'Народ танцює у вітальні.', 'dançar'),
      gap(11, 'Eu ___ outra garrafa, se faz favor.', 'queria', 'Мені б іще одну пляшку, будь ласка. (чемно)', 'querer'),
      gap(12, 'Embora ___ tarde, ninguém quer ir embora.', 'seja', 'Хоча вже пізно, ніхто не хоче йти.', 'ser'),
    ],
  },
  conversation: [
    them('Finalmente! Entra, fica à vontade. O que bebes?', 'Нарешті! Заходь, почувайся як удома. Що питимеш?'),
    write('Чемно попросіть келих вина.', 'Queria um copo de vinho, se faz favor', 'Queria um copo de vinho', 'Queria um copo de vinho, por favor', 'Um copo de vinho, se faz favor', 'Um copo de vinho, por favor', 'Um copo de vinho', 'Podia ser um copo de vinho', 'Bebo um copo de vinho', 'Pode ser um copo de vinho'),
    them('É caseiro, fez o meu avô. Lembras-te do Zé?', 'Воно домашнє, зробив мій дідусь. Пам’ятаєш Зе?'),
    pick('Скажіть: так, ми познайомилися на весіллі.', 'Lembro-me! Conhecemo-nos no casamento.', 'Lembra-me! Conhecíamos no casamento.', 'Me lembro! Conhecemos-nos no casamento.'),
    them('Ele estava a contar uma piada. Zé, conta outra vez!', 'Він саме розповідав жарт. Зе, розкажи ще раз!'),
    pick('Скажіть: хочу, щоб він розказав повільно!', 'Quero que ele conte devagar!', 'Quero que ele conta devagar!', 'Quero ele contar devagar!'),
    them('Então, já falas português melhor do que eu!', 'Ого, та ти вже говориш португальською краще за мене!'),
    write('Запропонуйте тост: за дружбу!', 'À amizade', 'Vamos fazer um brinde à amizade', 'Um brinde à amizade', 'À nossa amizade', 'Vamos brindar à amizade', 'À nossa', 'Um brinde à nossa amizade', 'Brindemos à amizade'),
    them('À nossa! Já vais? Ainda é cedo!', 'Будьмо! Уже йдеш? Ще рано!'),
    pick('Скажіть, що вже пізненько, але це треба повторити.', 'Já se faz tarde, mas temos de repetir isto!', 'Já se faz tarde, mas tínhamos de repetir isto ontem!', 'Já se faz ressaca, mas temos de repetir isto!'),
  ],
}
