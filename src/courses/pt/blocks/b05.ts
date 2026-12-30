import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(5)

export const b05: Block = {
  id: 5,
  level: 1,
  title: 'Дім і ремонт',
  words: [
    word('torneira', 'noun', 'a torneira', 'кран', 'A torneira está a pingar.', 'Кран капає.'),
    word('avariado', 'adj', 'avariado', 'зламаний (про техніку)', 'O frigorífico está avariado.', 'Холодильник зламаний.', { alts: ['avariada'] }),
    word('arranjar', 'verb', 'arranjar', 'лагодити; діставати', 'Sabes arranjar isto?', 'Умієш це полагодити?', { alts: ['consertar', 'reparar'] }),
    word('cano', 'noun', 'o cano', 'труба', 'O cano está roto.', 'Труба прорвана.'),
    word('dentro', 'adv', 'dentro', 'усередині', 'As chaves estão dentro da gaveta.', 'Ключі в шухляді.', { alts: ['dentro de'] }),

    word('ferramenta', 'noun', 'a ferramenta', 'інструмент', 'Tens ferramentas em casa?', 'У тебе вдома є інструменти?'),
    word('martelo', 'noun', 'o martelo', 'молоток', 'Empresta-me o martelo?', 'Позичите молоток?'),
    word('parede', 'noun', 'a parede', 'стіна', 'Estamos a pintar a parede.', 'Ми фарбуємо стіну.'),
    word('pendurar', 'verb', 'pendurar', 'вішати', 'Onde penduro o quadro?', 'Де повісити картину?'),
    word('partir', 'verb', 'partir', 'розбивати, ламати', 'Cuidado, vais partir o copo!', 'Обережно, розіб’єш склянку!'),

    word('lampada', 'noun', 'a lâmpada', 'лампочка', 'A lâmpada está fundida.', 'Лампочка перегоріла.'),
    word('ligar', 'verb', 'ligar', 'вмикати; телефонувати', 'Podes ligar a luz?', 'Можеш увімкнути світло?', { note: '*Ligar a* – телефонувати: *Ligo à Ana logo.*' }),
    word('desligar', 'verb', 'desligar', 'вимикати', 'Desligas a televisão?', 'Вимкнеш телевізор?'),
    word('sujo', 'adj', 'sujo', 'брудний', 'O chão está sujo.', 'Підлога брудна.', { alts: ['suja'] }),
    word('limpo', 'adj', 'limpo', 'чистий', 'A cozinha já está limpa.', 'Кухня вже чиста.', { alts: ['limpa'] }),

    word('limpar', 'verb', 'limpar', 'прибирати, чистити', 'Ao sábado limpamos a casa.', 'У суботу ми прибираємо вдома.'),
    word('cruzeta', 'noun', 'a cruzeta', 'вішак, плічка', 'Pendura o casaco numa cruzeta.', 'Повісь пальто на плічка.', { alts: ['o cabide'], local: { standard: 'o cabide' } }),
    word('estragado', 'adj', 'estragado', 'зіпсований', 'O leite está estragado.', 'Молоко зіпсоване.', { alts: ['estragada'] }),
    word('fora', 'adv', 'fora', 'надворі, поза домом', 'Hoje jantamos fora.', 'Сьогодні ми вечеряємо не вдома.'),
    word('enquanto', 'other', 'enquanto', 'поки, тим часом як', 'Eu cozinho enquanto tu limpas.', 'Я готую, поки ти прибираєш.'),
  ],
  phrases: [
    phrase('maozinha', 'Dás-me uma mãozinha?', 'Допоможеш мені?', 'Isto é pesado. Dás-me uma mãozinha?', 'Це важке. Допоможеш мені?', { note: 'Дослівно: «Даси мені ручку?»', alts: ['Dás-me uma mão'] }),
    phrase('jeito', 'Não tenho jeito para isto.', 'Я не маю до цього хисту.', 'Liga ao canalizador, não tenho jeito para isto.', 'Подзвони сантехніку, я не маю до цього хисту.'),
    phrase('passa', 'O que é que se passa?', 'Що відбувається?', 'Tanto barulho! O que é que se passa?', 'Стільки шуму! Що відбувається?', { alts: ['O que se passa', 'Que se passa'] }),
    phrase('esta-feito', 'Já está!', 'Готово!', 'Só mais um parafuso… Já está!', 'Ще один гвинт… Готово!'),
  ],
  saying: saying('trancas', 'Casa roubada, trancas à porta.', 'Після бійки кулаками не махають.', 'Agora queres arranjar o cano? Casa roubada, trancas à porta.', 'Тепер хочеш лагодити трубу? Після бійки кулаками не махають.', { note: 'Дослівно: «Хату обікрали – засуви на двері». Про запізнілу обережність.' }),
  slang: [
    slang('bife', 'friendly', 'estar feito ao bife', 'влипнути, мати халепу', 'Sem água quente estamos feitos ao bife.', 'Без гарячої води ми влипли.'),
    slang('desenrascar', 'friendly', 'desenrascar-se', 'викручуватися, давати собі раду', 'Não te preocupes, eu desenrasco-me.', 'Не хвилюйся, я дам собі раду.', { note: 'Дуже португальське вміння: знайти вихід із нічого.' }),
  ],
  grammar: {
    title: 'Дія зараз: estar a + інфінітив',
    verbs: [],
    body: [
      'Коли дія відбувається просто зараз, португальці кажуть *estar a* + інфінітив: *Estou a cozinhar.* – «Я (зараз) готую».',
      'Змінюється лише *estar*, друге дієслово лишається незмінним: *estou a ler, estás a ler, estão a ler*.',
      'Порівняйте: *Cozinho bem* – «Я добре готую» (взагалі), *Estou a cozinhar* – «Я готую» (зараз).',
      'Так само працює *andar a* + інфінітив, якщо щось триває останнім часом: *Ando a pintar a casa.*',
      'Форма із закінченням *-ndo* замість *a* + інфінітив – бразильська. Вас зрозуміють, але тут так майже не кажуть.',
    ],
    gaps: [
      gap(1, 'Eu ___ a arranjar a torneira.', 'estou', 'Я лагоджу кран.', 'estar'),
      gap(2, 'O que é que tu estás a ___?', 'fazer', 'Що ти робиш?', 'fazer'),
      gap(3, 'Eles ___ a pintar a sala.', 'estão', 'Вони фарбують вітальню.', 'estar', ['andam']),
      gap(4, 'A máquina está a ___ muito barulho.', 'fazer', 'Машина дуже шумить.', 'fazer'),
      gap(5, 'Nós ___ a limpar a cozinha.', 'estamos', 'Ми прибираємо на кухні.', 'estar'),
      gap(6, 'Tu ___ a ouvir a música?', 'estás', 'Ти чуєш музику?', 'estar'),
      gap(7, 'O Rui está a ___ o quadro.', 'pendurar', 'Руй вішає картину.', 'pendurar'),
      gap(8, 'O vizinho ___ a ligar.', 'está', 'Телефонує сусід.', 'estar'),
      gap(9, 'Estamos a ___ de casa agora.', 'sair', 'Ми саме виходимо з дому.', 'sair'),
      gap(10, 'Eu ando a ___ um livro sobre Portugal.', 'ler', 'Я зараз читаю книжку про Португалію.', 'ler'),
      gap(11, 'Vocês ___ a ver televisão?', 'estão', 'Ви дивитеся телевізор?', 'estar'),
      gap(12, 'Não posso falar, estou a ___.', 'conduzir', 'Не можу говорити, я за кермом.', 'conduzir'),
    ],
  },
  conversation: [
    them('Que barulho! O que é que se passa?', 'Який шум! Що відбувається?'),
    pick('Скажіть, що ви лагодите кран.', 'Estou a arranjar a torneira.', 'Sou a arranjar a torneira.', 'Estou arranjo a torneira.'),
    them('Sozinho? Tens ferramentas?', 'Сам? Інструменти маєш?'),
    write('Скажіть: маю, але молоток у шухляді. (= усередині шухляди)', 'Tenho, mas o martelo está dentro da gaveta', 'Tenho, mas o martelo está na gaveta', 'Sim, mas o martelo está dentro da gaveta', 'Sim, mas o martelo está na gaveta'),
    them('Está aqui. E a luz? A lâmpada não liga.', 'Ось він. А світло? Лампочка не вмикається.'),
    pick('Скажіть, що лампочка перегоріла.', 'A lâmpada está fundida.', 'A lâmpada está limpa.', 'A lâmpada está pendurada.'),
    them('Vou buscar outra. Precisas de mais alguma coisa?', 'Піду по іншу. Тобі потрібно ще щось?'),
    write('Попросіть допомогти (дослівно «дати ручку»).', 'Dás-me uma mãozinha?', 'Sim, dás-me uma mãozinha?', 'Dás-me uma mão?', 'Sim, dás-me uma mão?'),
    them('Claro! Eu limpo o chão enquanto tu acabas isso.', 'Звісно! Я витру підлогу, поки ти це закінчиш.'),
    pick('Скажіть, що готово, і запропонуйте повечеряти не вдома.', 'Já está! Jantamos fora?', 'Já está! Jantamos dentro?', 'Já estou! Jantas fora?'),
  ],
}
