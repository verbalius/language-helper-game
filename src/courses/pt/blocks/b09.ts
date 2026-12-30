import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(9)

export const b09: Block = {
  id: 9,
  level: 2,
  title: 'Здоров’я та лікар',
  words: [
    word('dor', 'noun', 'a dor', 'біль', 'Tenho dores nas costas.', 'У мене болить спина.', { note: 'У португальській біль «мають»: *ter dores*.' }),
    word('doente', 'adj', 'doente', 'хворий', 'O meu filho está doente.', 'Мій син хворий.'),
    word('febre', 'noun', 'a febre', 'температура, гарячка', 'Ontem tive febre.', 'Учора в мене була температура.'),
    word('sentir', 'verb', 'sentir', 'відчувати', 'Não sinto nada.', 'Я нічого не відчуваю.'),
    word('mal', 'adv', 'mal', 'погано', 'Dormi muito mal.', 'Я дуже погано спав.'),

    word('consulta', 'noun', 'a consulta', 'прийом у лікаря', 'Marquei uma consulta para terça.', 'Я записався на прийом на вівторок.'),
    word('garganta', 'noun', 'a garganta', 'горло', 'Tenho a garganta inflamada.', 'У мене запалене горло.'),
    word('tossir', 'verb', 'tossir', 'кашляти', 'Tossi a noite toda.', 'Я кашляв усю ніч.'),
    word('fraco', 'adj', 'fraco', 'слабкий', 'Ainda estou um pouco fraco.', 'Я ще трохи слабкий.', { alts: ['fraca'] }),
    word('depois', 'adv', 'depois', 'потім, після', 'Tome um comprimido depois do jantar.', 'Прийміть таблетку після вечері.', { alts: ['depois de'] }),

    word('comprimido', 'noun', 'o comprimido', 'таблетка', 'Tomei dois comprimidos.', 'Я випив дві таблетки.', { note: 'Ліки *tomamos*, а не *bebemos*.' }),
    word('constipacao', 'noun', 'a constipação', 'застуда', 'É só uma constipação.', 'Це просто застуда.', { note: 'Фальшивий друг: англійське *constipation* – зовсім інше.' }),
    word('melhorar', 'verb', 'melhorar', 'одужувати, покращувати(ся)', 'O tempo melhorou.', 'Погода покращилася.'),
    word('grave', 'adj', 'grave', 'серйозний, тяжкий', 'Não é nada grave.', 'Нічого серйозного.'),
    word('pior', 'adv', 'pior', 'гірше', 'Hoje estou pior do que ontem.', 'Сьогодні мені гірше, ніж учора.'),

    word('urgencias', 'noun', 'as urgências', 'відділення невідкладної допомоги', 'Fomos às urgências de noite.', 'Уночі ми поїхали до невідкладної.', { alts: ['a urgência'] }),
    word('cair', 'verb', 'cair', 'падати', 'Caí nas escadas.', 'Я впав на сходах.'),
    word('aleijar-se', 'verb', 'aleijar-se', 'забитися, поранитися', 'O miúdo caiu e aleijou-se.', 'Малий упав і забився.', { alts: ['magoar-se'] }),
    word('inchado', 'adj', 'inchado', 'набряклий, опухлий', 'O pé está inchado.', 'Нога набрякла.', { alts: ['inchada'] }),
    word('respirar', 'verb', 'respirar', 'дихати', 'Respire fundo, por favor.', 'Дихайте глибоко, будь ласка.'),
  ],
  phrases: [
    phrase('melhoras', 'As melhoras!', 'Одужуй(те)!', 'Ficas em casa hoje? As melhoras!', 'Сьогодні лишаєшся вдома? Одужуй!'),
    phrase('doi', 'Dói-me a cabeça.', 'У мене болить голова.', 'Não posso sair, dói-me a cabeça.', 'Я не можу вийти, у мене болить голова.', { note: 'Коли болить щось у множині, кажуть *doem*: *Doem-me as pernas.*', alts: ['Tenho dores de cabeça'] }),
    phrase('sente', 'O que é que sente?', 'Що вас турбує? (питає лікар)', 'Bom dia. Então, o que é que sente?', 'Добрий день. То що вас турбує?', { alts: ['O que sente'] }),
    phrase('alergico', 'Sou alérgico a este medicamento.', 'У мене алергія на ці ліки.', 'Atenção, sou alérgico a este medicamento.', 'Увага, у мене алергія на ці ліки.', { alts: ['Sou alérgica a este medicamento'], note: 'Жінка скаже *alérgica*.' }),
  ],
  saying: saying('prevenir', 'Mais vale prevenir do que remediar.', 'Краще запобігти, ніж лікувати.', 'Leva o casaco. Mais vale prevenir do que remediar.', 'Візьми куртку. Краще запобігти, ніж лікувати.', { alts: ['Mais vale prevenir que remediar'] }),
  slang: [
    slang('partido', 'friendly', 'estar todo partido', 'бути геть розбитим (від утоми)', 'Fui ao ginásio e estou todo partido.', 'Я сходив у спортзал і тепер геть розбитий.', { alts: ['estar toda partida'] }),
    slang('bota', 'rude', 'bater a bota', 'врізати дуба (померти)', 'O velho carro bateu a bota.', 'Стара машина врізала дуба.', { note: 'Про людину звучить грубо. Про техніку – жартома.' }),
  ],
  grammar: {
    title: 'Минулий завершений: poder, querer, saber, ver, vir',
    tense: 'preterite',
    verbs: ['poder', 'querer', 'saber', 'ver', 'vir', 'dar'],
    body: [
      'Ще кілька дієслів із власним коренем: *pude, quis, soube*. Їх варто вивчити вголос, цілими фразами.',
      '*Soube* зазвичай означає «дізнався»: *Soube a notícia ontem.*',
      '*Não quis* – «не захотів, відмовився», *não pude* – «не зміг».',
      'Знову пара *ver* і *vir*: *vi* – «я побачив», *vim* – «я прийшов»; *viu* – «він побачив», *veio* – «він прийшов».',
      '*Dar* теж неправильне: *dei, deste, deu, demos, deram*.',
    ],
    gaps: [
      gap(1, 'Ontem eu não ___ ir trabalhar.', 'pude', 'Учора я не зміг піти на роботу.', 'poder'),
      gap(2, 'O médico ___ falar comigo.', 'quis', 'Лікар захотів поговорити зі мною.', 'querer'),
      gap(3, 'Eu ___ ontem que estás doente.', 'soube', 'Я вчора дізнався, що ти хворий.', 'saber'),
      gap(4, 'Tu já ___ o médico?', 'viste', 'Ти вже бачив лікаря?', 'ver'),
      gap(5, 'A Ana ___ comigo às urgências.', 'veio', 'Ана приїхала зі мною до невідкладної.', 'vir'),
      gap(6, 'Eles não ___ esperar.', 'quiseram', 'Вони не захотіли чекати.', 'querer'),
      gap(7, 'Eu ___ de táxi.', 'vim', 'Я приїхав на таксі.', 'vir'),
      gap(8, 'O médico ___-me uma receita.', 'deu', 'Лікар дав мені рецепт.', 'dar'),
      gap(9, 'Nós não ___ entrar.', 'pudemos', 'Ми не змогли ввійти.', 'poder'),
      gap(10, 'Ontem eu ___ a tua mãe na farmácia.', 'vi', 'Учора я бачив твою маму в аптеці.', 'ver'),
      gap(11, 'Como é que vocês ___ disso?', 'souberam', 'Як ви про це дізналися?', 'saber'),
      gap(12, 'Tu ___ sozinho?', 'vieste', 'Ти прийшов сам?', 'vir'),
    ],
  },
  conversation: [
    them('Bom dia. Então, o que é que sente?', 'Добрий день. То що вас турбує?'),
    write('Скажіть, що болить голова.', 'Dói-me a cabeça', 'Tenho dores de cabeça', 'Bom dia. Dói-me a cabeça', 'Tenho dor de cabeça', 'Tenho uma dor de cabeça'),
    them('E tem febre?', 'А температура є?'),
    pick('Скажіть, що вчора була, і ви погано спали.', 'Ontem tive. E dormi muito mal.', 'Ontem teve. E dormiu muito mal.', 'Ontem estive. E dormi muito má.'),
    them('Abra a boca… A garganta está inflamada. Tomou alguma coisa?', 'Відкрийте рота… Горло запалене. Щось приймали?'),
    write('Скажіть: я випив дві таблетки.', 'Tomei dois comprimidos', 'Sim, tomei dois comprimidos', 'Já tomei dois comprimidos', 'Ontem tomei dois comprimidos'),
    them('Fez bem. Porque é que não veio mais cedo?', 'Правильно зробили. Чому ж не прийшли раніше?'),
    pick('Поясніть, що не змогли записатися на прийом.', 'Não pude marcar consulta.', 'Não pôde marcar consulta.', 'Não quiseste marcar consulta.'),
    them('Não é grave, é uma constipação. As melhoras!', 'Нічого серйозного, це застуда. Одужуйте!'),
    pick('Подякуйте й скажіть, що вам уже краще.', 'Obrigado, doutora. Já me sinto melhor!', 'Obrigado, doutora. Já me sente pior!', 'Obrigado, doutora. Já caí melhor!'),
  ],
}
