import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(6)

export const b06: Block = {
  id: 6,
  level: 2,
  title: 'Учора',
  words: [
    word('ontem', 'adv', 'ontem', 'учора', 'Ontem trabalhei até tarde.', 'Учора я працював допізна.'),
    word('chegar', 'verb', 'chegar', 'прибувати, приходити', 'Cheguei a casa às oito.', 'Я прийшов додому о восьмій.', { note: 'Кажуть *chegar a* (місце): *chegar a casa*.' }),
    word('jantar', 'noun', 'o jantar', 'вечеря', 'O jantar está pronto.', 'Вечеря готова.'),
    word('conversar', 'verb', 'conversar', 'розмовляти', 'Conversámos durante horas.', 'Ми розмовляли кілька годин.', { alts: ['falar'] }),
    word('divertido', 'adj', 'divertido', 'веселий, цікавий', 'O teu amigo é muito divertido.', 'Твій друг дуже веселий.', { alts: ['divertida'] }),

    word('noite', 'noun', 'a noite', 'вечір; ніч', 'Ontem à noite fiquei em casa.', 'Учора ввечері я був удома.'),
    word('acordar', 'verb', 'acordar', 'прокидатися; будити', 'Acordei às seis da manhã.', 'Я прокинувся о шостій ранку.'),
    word('mensagem', 'noun', 'a mensagem', 'повідомлення', 'Recebeste a minha mensagem?', 'Ти отримав моє повідомлення?'),
    word('encontrar', 'verb', 'encontrar', 'знаходити; зустрічати', 'Encontrei o Pedro na rua.', 'Я зустрів Педру на вулиці.'),
    word('ultimo', 'adj', 'último', 'останній', 'Comeste o último bolo!', 'Ти з’їв останнє тістечко!', { alts: ['última'] }),

    word('fim-de-semana', 'noun', 'o fim de semana', 'вихідні', 'Passei o fim de semana em casa.', 'Я провів вихідні вдома.', { note: 'Однина: *este fim de semana* – «на цих вихідних».' }),
    word('passear', 'verb', 'passear', 'гуляти', 'Ao domingo passeamos à beira-mar.', 'У неділю ми гуляємо біля моря.'),
    word('almoco', 'noun', 'o almoço', 'обід', 'Paguei o almoço a todos.', 'Я заплатив за обід для всіх.'),
    word('filme', 'noun', 'o filme', 'фільм', 'O filme acabou à meia-noite.', 'Фільм закінчився опівночі.'),
    word('aborrecido', 'adj', 'aborrecido', 'нудний; роздратований', 'A reunião é sempre aborrecida.', 'Нарада завжди нудна.', { alts: ['aborrecida', 'chato'] }),

    word('dancar', 'verb', 'dançar', 'танцювати', 'Dancei a noite toda.', 'Я танцював усю ніч.'),
    word('passeio', 'noun', 'o passeio', 'прогулянка; тротуар', 'Gostaste do passeio?', 'Тобі сподобалася прогулянка?'),
    word('descansar', 'verb', 'descansar', 'відпочивати', 'Descansaste no domingo?', 'Ти відпочив у неділю?'),
    word('esquisito', 'adj', 'esquisito', 'дивний', 'Este café tem um sabor esquisito.', 'У цієї кави дивний смак.', { alts: ['esquisita', 'estranho'] }),
    word('tarde', 'adv', 'tarde', 'пізно', 'Já é tarde, vamos para casa.', 'Уже пізно, ходімо додому.', { note: 'А *a tarde* – «час після обіду».' }),
  ],
  phrases: [
    phrase('correu', 'Como correu?', 'Як усе пройшло?', 'E a entrevista, como correu?', 'А співбесіда, як усе пройшло?', { alts: ['Como é que correu'] }),
    phrase('bem', 'Correu bem.', 'Усе пройшло добре.', 'Correu bem, já posso descansar.', 'Усе пройшло добре, тепер можу відпочити.'),
    phrase('quanto-tempo', 'Há quanto tempo!', 'Скільки літ, скільки зим!', 'Olha a Marta! Há quanto tempo!', 'Ого, Марта! Скільки літ, скільки зим!'),
    phrase('digas', 'Não me digas!', 'Та невже!', '– Encontrei o teu chefe na praia. – Não me digas!', '– Я зустрів твого начальника на пляжі. – Та невже!'),
  ],
  saying: saying('aguas', 'Águas passadas não movem moinhos.', 'Що було, те загуло.', 'Já não penso nisso. Águas passadas não movem moinhos.', 'Я вже про це не думаю. Що було, те загуло.', { note: 'Дослівно: «Вода, що минула, млина не крутить».' }),
  slang: [
    slang('altamente', 'friendly', 'altamente', 'супер, класно', 'A festa foi altamente!', 'Вечірка була супер!', { note: 'Дослівно «високо», але в розмові це захоплення.' }),
    slang('seca', 'friendly', 'uma seca', 'нудота, нуднятина', 'Que seca de filme!', 'Що за нудний фільм!', { alts: ['seca', 'que seca'] }),
  ],
  grammar: {
    title: 'Минулий завершений: правильні дієслова',
    tense: 'preterite',
    verbs: ['falar', 'comer', 'abrir', 'chegar'],
    body: [
      'Цей час розповідає про те, що сталося й закінчилося: *Ontem trabalhei. Comi tudo.* Українською зазвичай «зробив», «з’їв».',
      'Рід не змінюється: *falei* – і «я сказав», і «я сказала». Особу видно із закінчення.',
      'У формі *nós* дієслова на *-ar* мають наголос: *falámos* – «ми поговорили», *falamos* – «ми говоримо». На слух різниця невелика, тож допомагає контекст.',
      'У дієслів на *-er* та *-ir* форма *nós* однакова в обох часах: *comemos, abrimos*. Підкаже слово на зразок *ontem*.',
      'Перед *-ei* змінюється правопис, щоб зберегти звук: *cheguei*, *fiquei*, *dancei*.',
    ],
    gaps: [
      gap(1, 'Ontem eu ___ com a minha mãe.', 'falei', 'Учора я поговорив з мамою.', 'falar'),
      gap(2, 'Tu ___ a minha mensagem?', 'recebeste', 'Ти отримав моє повідомлення?', 'receber'),
      gap(3, 'O filme ___ às onze.', 'acabou', 'Фільм закінчився об одинадцятій.', 'acabar'),
      gap(4, 'Ontem nós ___ até tarde.', 'conversámos', 'Учора ми розмовляли допізна.', 'conversar'),
      gap(5, 'Eles ___ o bolo todo.', 'comeram', 'Вони з’їли все тістечко.', 'comer'),
      gap(6, 'Eu ___ atrasado ao trabalho.', 'cheguei', 'Я прийшов на роботу із запізненням.', 'chegar'),
      gap(7, 'Tu ___ a janela?', 'abriste', 'Ти відчинив вікно?', 'abrir'),
      gap(8, 'A Rita ___ uma cerveja.', 'bebeu', 'Ріта випила пива.', 'beber'),
      gap(9, 'Ontem nós ___ de casa cedo.', 'saímos', 'Учора ми рано вийшли з дому.', 'sair'),
      gap(10, 'Vocês ___ do passeio?', 'gostaram', 'Вам сподобалася прогулянка?', 'gostar'),
      gap(11, 'Eu ___ a noite toda.', 'dancei', 'Я танцював усю ніч.', 'dançar'),
      gap(12, 'O Rui ___ o copo.', 'partiu', 'Руй розбив склянку.', 'partir'),
    ],
  },
  conversation: [
    them('Olha quem é ele! Há quanto tempo!', 'Дивись, хто тут! Скільки літ, скільки зим!'),
    pick('Привітайтеся й спитайте, як минули вихідні.', 'Olá! Então, como correu o fim de semana?', 'Olá! Então, como corri o fim de semana?', 'Olá! Então, como corre ontem o fim de semana?'),
    them('Muito bem! Encontrei a Marta e dançámos a noite toda.', 'Дуже добре! Я зустріла Марту, і ми танцювали всю ніч.'),
    write('Здивуйтеся: «Та невже!»', 'Não me digas'),
    them('A sério! E tu, o que fizeste ontem?', 'Серйозно! А ти що робив учора?'),
    pick('Скажіть, що прокинулися пізно й відпочивали.', 'Acordei tarde e descansei.', 'Acordo tarde e descansou.', 'Acordaste tarde e descansaste.'),
    them('E à noite? Ficaste em casa?', 'А ввечері? Був удома?'),
    write('Скажіть: я поговорив з мамою.', 'Falei com a minha mãe', 'Conversei com a minha mãe', 'Sim, falei com a minha mãe', 'Fiquei, falei com a minha mãe', 'Sim, conversei com a minha mãe', 'Falei com a mãe'),
    them('E viste o filme novo?', 'А новий фільм бачив?'),
    pick('Скажіть, що це була нудьга.', 'Vi, foi uma seca!', 'Vi, foi altamente!', 'Vi, fui uma seca!'),
  ],
}
