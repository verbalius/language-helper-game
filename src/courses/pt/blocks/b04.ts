import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(4)

export const b04: Block = {
  id: 4,
  level: 1,
  title: 'Покупки та гроші',
  words: [
    word('loja', 'noun', 'a loja', 'крамниця', 'A loja abre às nove.', 'Крамниця відчиняється о дев’ятій.'),
    word('preco', 'noun', 'o preço', 'ціна', 'Qual é o preço?', 'Яка ціна?'),
    word('trazer', 'verb', 'trazer', 'приносити, привозити', 'Trago um saco de casa.', 'Я беру пакет із дому.', { note: '*Trazer* – сюди, до того, хто говорить. *Levar* – туди, від нього.' }),
    word('barato', 'adj', 'barato', 'дешевий', 'O peixe hoje está barato.', 'Риба сьогодні дешева.', { alts: ['barata'] }),
    word('caro', 'adj', 'caro', 'дорогий (про ціну)', 'Este casaco é muito caro.', 'Це пальто дуже дороге.', { alts: ['cara'] }),

    word('saco', 'noun', 'o saco', 'пакет, торба', 'Quer saco?', 'Вам потрібен пакет?'),
    word('sapatilhas', 'noun', 'as sapatilhas', 'кросівки', 'Quero umas sapatilhas novas.', 'Я хочу нові кросівки.', { alts: ['os ténis'], local: { standard: 'os ténis' } }),
    word('experimentar', 'verb', 'experimentar', 'приміряти, пробувати', 'Posso experimentar?', 'Можна приміряти?'),
    word('apertado', 'adj', 'apertado', 'тісний', 'As calças estão apertadas.', 'Штани затісні.', { alts: ['apertada'] }),
    word('demais', 'adv', 'demais', 'занадто', 'É caro demais!', 'Це занадто дорого!', { alts: ['de mais'] }),

    word('roupa', 'noun', 'a roupa', 'одяг', 'A roupa está em promoção.', 'На одяг знижка.', { note: 'Завжди в однині: *a roupa é cara*.' }),
    word('largo', 'adj', 'largo', 'широкий', 'Esta camisola é larga.', 'Цей светр широкий.', { alts: ['larga'] }),
    word('trocar', 'verb', 'trocar', 'обмінювати', 'Queria trocar esta camisa.', 'Я хотів би обміняти цю сорочку.'),
    word('dar', 'verb', 'dar', 'давати', 'Dás-me o saco?', 'Даси мені пакет?'),
    word('tanto', 'adv', 'tanto', 'так багато, стільки', 'Não posso gastar tanto.', 'Я не можу стільки витрачати.'),

    word('promocao', 'noun', 'a promoção', 'знижка, акція', 'Há promoções hoje?', 'Сьогодні є знижки?'),
    word('talao', 'noun', 'o talão', 'чек (із каси)', 'Tem o talão?', 'Чек маєте?', { alts: ['o recibo'] }),
    word('gastar', 'verb', 'gastar', 'витрачати', 'Gastas muito em roupa?', 'Ти багато витрачаєш на одяг?'),
    word('pedir', 'verb', 'pedir', 'просити, замовляти', 'Peço sempre um desconto.', 'Я завжди прошу знижку.', { note: '*Pedir* – просити щось, *perguntar* – питати про щось.' }),
    word('entao', 'adv', 'então', 'отже, тоді, то що', 'Então, leva ou não leva?', 'То що, берете чи ні?'),
  ],
  phrases: [
    phrase('ver', 'Estou só a ver.', 'Я просто дивлюся.', '– Precisa de ajuda? – Não, obrigado, estou só a ver.', '– Вам допомогти? – Ні, дякую, я просто дивлюся.'),
    phrase('quanto', 'Quanto custa isto?', 'Скільки це коштує?', 'Desculpe, quanto custa isto?', 'Перепрошую, скільки це коштує?', { alts: ['Quanto é que isto custa', 'Quanto custa'] }),
    phrase('fica-bem', 'Fica-te bem!', 'Тобі личить!', 'Que casaco giro! Fica-te bem!', 'Яке гарне пальто! Тобі личить!'),
    phrase('contribuinte', 'Quer com contribuinte?', 'Вам чек із податковим номером?', 'São dez euros. Quer com contribuinte?', 'Десять євро. Вам чек із податковим номером?', { note: 'Це питають на касі. *Número de contribuinte* – ваш NIF. Не потрібно – скажіть *Não, obrigado*.' }),
  ],
  saying: saying('barato', 'O barato sai caro.', 'Скупий платить двічі.', 'Estas sapatilhas já estão rotas. O barato sai caro!', 'Ці кросівки вже подерті. Скупий платить двічі!', { note: 'Дослівно: «Дешеве виходить дорого».' }),
  slang: [
    slang('guito', 'friendly', 'o guito', 'бабки (гроші)', 'Estou sem guito.', 'Я без бабок.'),
    slang('olhos', 'friendly', 'custar os olhos da cara', 'коштувати шалених грошей', 'Este telemóvel custa os olhos da cara.', 'Цей телефон коштує шалених грошей.', { note: 'Дослівно: «коштувати очей з обличчя».' }),
  ],
  grammar: {
    title: 'Теперішній час: інші неправильні дієслова',
    tense: 'present',
    verbs: ['querer', 'saber', 'dar', 'trazer', 'ver', 'vir', 'pedir', 'sair'],
    body: [
      'У багатьох дієслів неправильна лише форма *eu*, а решта звичайні: *peço, pedes, pede*; *ouço, ouves, ouve*; *trago, trazes, traz*.',
      '*Saber* – «знати» і «вміти»: *Sei cozinhar.* – «Я вмію готувати».',
      'Не плутайте: *vêm* – «вони приходять» (від *vir*), *veem* – «вони бачать» (від *ver*).',
      'Форми *traz*, *faz*, *diz* у третій особі не мають *-e* на кінці.',
      '*Sair de* – «виходити з»: *Saio de casa às oito.*',
    ],
    gaps: [
      gap(1, 'Eu ___ estas sapatilhas.', 'quero', 'Я хочу ці кросівки.', 'querer'),
      gap(2, 'Eu não ___ o preço.', 'sei', 'Я не знаю ціни.', 'saber'),
      gap(3, 'Tu ___ o talão?', 'trazes', 'Ти принесеш чек?', 'trazer'),
      gap(4, 'Eu ___ sempre ajuda à Ana.', 'peço', 'Я завжди прошу допомоги в Ани.', 'pedir'),
      gap(5, 'Eles ___ às compras connosco.', 'vêm', 'Вони йдуть із нами по покупки.', 'vir'),
      gap(6, 'Nós ___ de casa às dez.', 'saímos', 'Ми виходимо з дому о десятій.', 'sair'),
      gap(7, 'A loja ___ sacos de papel.', 'dá', 'У крамниці дають паперові пакети.', 'dar'),
      gap(8, 'Eu não ___ nada sem óculos.', 'vejo', 'Я нічого не бачу без окулярів.', 'ver'),
      gap(9, 'Tu ___ um saco?', 'queres', 'Тобі потрібен пакет?', 'querer'),
      gap(10, 'Eu ___ a roupa amanhã.', 'trago', 'Я принесу одяг завтра.', 'trazer'),
      gap(11, 'Vocês ___ onde fica a loja?', 'sabem', 'Ви знаєте, де крамниця?', 'saber'),
      gap(12, 'Eu ___ do trabalho às seis.', 'saio', 'Я виходжу з роботи о шостій.', 'sair'),
    ],
  },
  conversation: [
    them('Boa tarde! Precisa de ajuda?', 'Добрий день! Вам допомогти?'),
    write('Скажіть: ні, дякую, я просто дивлюся.', 'Não, obrigado, estou só a ver', 'Não, obrigada, estou só a ver', 'Obrigado, estou só a ver', 'Obrigada, estou só a ver', 'Estou só a ver', 'Estou só a ver, obrigado', 'Estou só a ver, obrigada'),
    them('Esteja à vontade. As sapatilhas estão em promoção.', 'Будь ласка. На кросівки знижка.'),
    pick('Спитайте, чи можна приміряти оці.', 'Posso experimentar estas?', 'Pode experimentar estas?', 'Posso experimento estas?'),
    them('Claro! Então, estão boas?', 'Звісно! Ну як, підходять?'),
    pick('Скажіть, що вони трохи тісні.', 'Estão um bocado apertadas.', 'São um bocado apertado.', 'Está um bocado largas.'),
    them('Trago já o número acima.', 'Зараз принесу на розмір більші.'),
    write('Спитайте, скільки це коштує.', 'Quanto custam?', 'Quanto custa isto?', 'Quanto custa?', 'Quanto é?', 'Quanto é que custam?', 'Quanto é que custa?', 'Qual é o preço?', 'Quanto custam estas?', 'E quanto custam?', 'Quanto custam as sapatilhas?'),
    them('Quarenta euros. Quer com contribuinte?', 'Сорок євро. Вам чек із податковим номером?'),
    pick('Погодьтеся на номер і попросіть пакет.', 'Quero, sim. E dá-me um saco, se faz favor?', 'Quer, sim. E dou-me um saco, se faz favor?', 'Queres, sim. E dás um saco, se faz favor?'),
  ],
}
