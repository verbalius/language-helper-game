import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(11)

export const b11: Block = {
  id: 11,
  level: 3,
  title: 'Дитинство й родина',
  words: [
    word('infancia', 'noun', 'a infância', 'дитинство', 'Tive uma infância feliz.', 'У мене було щасливе дитинство.'),
    word('miudo', 'noun', 'o miúdo', 'малий, дитина', 'Os miúdos estão na escola.', 'Малі в школі.', { alts: ['a miúda', 'a criança'] }),
    word('brincar', 'verb', 'brincar', 'гратися; жартувати', 'Brincávamos na rua até tarde.', 'Ми гралися на вулиці допізна.', { note: 'Грати в спорт чи карти – *jogar*, на інструменті – *tocar*.' }),
    word('velho', 'adj', 'velho', 'старий', 'A casa dos meus avós é velha.', 'Дім моїх бабусі й дідуся старий.', { alts: ['velha'] }),
    word('nunca', 'adv', 'nunca', 'ніколи', 'Nunca comia sopa.', 'Я ніколи не їв супу.'),

    word('avos', 'noun', 'os avós', 'бабуся й дідусь', 'Os meus avós moravam no campo.', 'Мої бабуся й дідусь жили в селі.', { note: '*O avô* – дідусь (закрите «о»), *a avó* – бабуся (відкрите «о»).' }),
    word('primo', 'noun', 'o primo', 'двоюрідний брат', 'Os meus primos moram no Porto.', 'Мої двоюрідні брати живуть у Порту.'),
    word('contar', 'verb', 'contar', 'розповідати; рахувати', 'O avô contava histórias.', 'Дідусь розповідав історії.'),
    word('crescer', 'verb', 'crescer', 'рости', 'Cresci numa cidade pequena.', 'Я виріс у маленькому місті.'),
    word('antigamente', 'adv', 'antigamente', 'колись, раніше', 'Antigamente não havia telemóveis.', 'Колись не було мобільних.', { alts: ['dantes'] }),

    word('aldeia', 'noun', 'a aldeia', 'село', 'No verão íamos para a aldeia.', 'Улітку ми їздили в село.'),
    word('quintal', 'noun', 'o quintal', 'подвір’я, садок біля дому', 'As galinhas andavam no quintal.', 'Кури ходили подвір’ям.'),
    word('lembrar-se', 'verb', 'lembrar-se', 'пам’ятати', 'Lembras-te do nosso cão?', 'Пам’ятаєш нашого собаку?', { note: 'З прийменником *de*: *lembro-me de ti*.', alts: ['lembrar-se de'] }),
    word('teimoso', 'adj', 'teimoso', 'упертий', 'Eu era muito teimoso.', 'Я був дуже впертий.', { alts: ['teimosa'] }),
    word('escondidas', 'adv', 'às escondidas', 'потай, крадькома', 'Comíamos doces às escondidas.', 'Ми потай їли солодощі.'),

    word('brinquedo', 'noun', 'o brinquedo', 'іграшка', 'Eu partilhava os brinquedos.', 'Я ділився іграшками.'),
    word('chorar', 'verb', 'chorar', 'плакати', 'O bebé chorava toda a noite.', 'Немовля плакало всю ніч.'),
    word('esquecer-se', 'verb', 'esquecer-se', 'забувати', 'Esqueci-me das chaves.', 'Я забув ключі.', { alts: ['esquecer', 'esquecer-se de'] }),
    word('traquina', 'adj', 'traquina', 'бешкетний', 'A minha filha é traquina.', 'Моя донька бешкетна.', { alts: ['traquinas'] }),
    word('querido', 'adj', 'querido', 'любий, дорогий', 'A minha avó era muito querida.', 'Моя бабуся була дуже мила.', { alts: ['querida'] }),
  ],
  phrases: [
    phrase('pequeno', 'Quando eu era pequeno…', 'Коли я був малим…', 'Quando eu era pequeno, morava aqui.', 'Коли я був малим, я жив тут.', { alts: ['Quando eu era pequena', 'Quando era pequeno', 'Quando era pequena'] }),
    phrase('saudades', 'Que saudades!', 'Як я скучив!', 'Olha esta fotografia… Que saudades!', 'Глянь на це фото… Як я скучив!'),
    phrase('damo-nos', 'Damo-nos bem.', 'Ми добре ладнаємо.', 'Tenho dois irmãos e damo-nos bem.', 'У мене двоє братів, і ми добре ладнаємо.'),
    phrase('cara', 'És a cara da tua mãe!', 'Ти викапана мама!', 'Meu Deus, és a cara da tua mãe!', 'Боже мій, ти викапана мама!'),
  ],
  saying: saying('peixe', 'Filho de peixe sabe nadar.', 'Яблуко від яблуні недалеко падає.', 'O pai é músico e ela também canta. Filho de peixe sabe nadar.', 'Батько музикант, і вона теж співає. Яблуко від яблуні недалеко падає.', { note: 'Дослівно: «Риб’яча дитина вміє плавати». Зазвичай це похвала.' }),
  slang: [
    slang('puto', 'friendly', 'o puto', 'малий, пацан', 'O puto joga muito bem.', 'Малий дуже добре грає.', { note: 'У Португалії це просто «хлопчик», а в Бразилії – лайка.' }),
    slang('cotas', 'friendly', 'os cotas', 'предки (батьки); старші люди', 'Os meus cotas estão de férias.', 'Мої предки у відпустці.'),
  ],
  grammar: {
    title: 'Минулий незавершений: правильні дієслова',
    tense: 'imperfect',
    verbs: ['morar', 'comer', 'abrir'],
    body: [
      'Цей час описує те, що тривало або повторювалося: *Morava na aldeia. Brincávamos todos os dias.* Українською зазвичай «жив», «гралися».',
      'Закінчення прості: *-ava* для дієслів на *-ar* та *-ia* для *-er* і *-ir*.',
      'Форми *eu* та *ele* однакові: *eu morava, ele morava*. Якщо незрозуміло, про кого мова, додайте займенник.',
      'Часто поруч стоять слова *antigamente, sempre, todos os dias, quando era pequeno*.',
      'Так само кажуть про вік і години в минулому: *Tinha dez anos. Eram três horas.*',
    ],
    gaps: [
      gap(1, 'Antigamente eu ___ na aldeia.', 'morava', 'Колись я жив у селі.', 'morar'),
      gap(2, 'Nós ___ na rua todos os dias.', 'brincávamos', 'Ми щодня гралися на вулиці.', 'brincar'),
      gap(3, 'A avó ___ muito bem.', 'cozinhava', 'Бабуся дуже добре готувала.', 'cozinhar'),
      gap(4, 'Tu ___ sopa quando eras pequeno?', 'comias', 'Ти їв суп, коли був малим?', 'comer'),
      gap(5, 'Os meus pais ___ muito.', 'trabalhavam', 'Мої батьки багато працювали.', 'trabalhar'),
      gap(6, 'Eu ___ sempre às oito.', 'saía', 'Я завжди виходив о восьмій.', 'sair'),
      gap(7, 'O avô ___ histórias à noite.', 'contava', 'Дідусь вечорами розповідав історії.', 'contar'),
      gap(8, 'Nós ___ às sete da manhã.', 'acordávamos', 'Ми прокидалися о сьомій ранку.', 'acordar'),
      gap(9, 'A minha tia ___ vinho ao almoço.', 'bebia', 'Моя тітка пила вино за обідом.', 'beber'),
      gap(10, 'Tu ___ muito?', 'choravas', 'Ти багато плакав?', 'chorar'),
      gap(11, 'Eles ___ as janelas de manhã.', 'abriam', 'Вони відчиняли вікна вранці.', 'abrir'),
      gap(12, 'Eu nunca ___ às escondidas.', 'fumava', 'Я ніколи не курив потай.', 'fumar'),
    ],
  },
  conversation: [
    them('Que fotografia bonita! Quem são estes miúdos?', 'Яке гарне фото! Хто ці малі?'),
    pick('Скажіть, що це ви з двоюрідними братами в селі.', 'Sou eu com os meus primos, na aldeia.', 'Sou eu com os meus avós, na cidade.', 'Estou eu com os meus primos, no aldeia.'),
    them('Moravas lá?', 'Ти там жив?'),
    write('Скажіть: ні, там жили мої бабуся й дідусь.', 'Não, os meus avós moravam lá', 'Não, moravam lá os meus avós', 'Não, os meus avós é que moravam lá', 'Não, lá moravam os meus avós', 'Não, os meus avós viviam lá', 'Os meus avós moravam lá'),
    them('E o que é que vocês faziam no verão?', 'А що ви робили влітку?'),
    pick('Скажіть, що ви щодня гралися в садку.', 'Brincávamos no quintal todos os dias.', 'Brincámos no quintal amanhã.', 'Brincavam no quintal todos os dias.'),
    them('Aposto que eras traquina!', 'Закладаюся, ти був бешкетником!'),
    write('Скажіть: так, і дуже впертий.', 'Era, e muito teimoso', 'Era, e muito teimosa', 'Sim, e muito teimoso', 'Sim, e muito teimosa', 'Sim, era muito teimoso', 'Sim, era muito teimosa', 'Era, e era muito teimoso', 'Era, e era muito teimosa'),
    them('E a tua avó? És a cara dela!', 'А твоя бабуся? Ти викапана вона!'),
    pick('Скажіть, що добре її пам’ятаєте й скучили.', 'Lembro-me bem dela. Que saudades!', 'Esqueço-me bem dela. Que saudades!', 'Lembra-se bem dela. Que saudades!'),
  ],
}
