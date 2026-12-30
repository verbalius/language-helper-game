import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(8)

export const b08: Block = {
  id: 8,
  level: 2,
  title: 'No trabalho',
  words: [
    word('robota', 'noun', 'робо́та', 'trabalho', 'У ме́не нова́ робо́та.', 'Tenho um trabalho novo.'),
    word('ofis', 'noun', 'о́фіс', 'escritório', 'Наш о́фіс у це́нтрі.', 'O nosso escritório é no centro.'),
    word('koleha', 'noun', 'коле́га', 'colega', 'Мій коле́га зі Льво́ва.', 'O meu colega é de Lviv.'),
    word('kerivnyk', 'noun', 'керівни́к', 'chefe', 'Керівни́к сього́дні в о́фісі.', 'O chefe está hoje no escritório.', { note: 'Uma mulher é *керівни́ця*.' }),
    word('zarplata', 'noun', 'зарпла́та', 'salário', 'Зарпла́та невели́ка, але́ робо́та ціка́ва.', 'O salário não é grande, mas o trabalho é interessante.'),

    word('vchytel', 'noun', 'вчи́тель', 'professor', 'Моя́ сестра́ – вчи́телька.', 'A minha irmã é professora.', { alts: ['учи́тель'], note: 'Uma mulher é *вчи́телька*.' }),
    word('likar', 'noun', 'лі́кар', 'médico', 'Він працю́є лі́карем.', 'Ele trabalha como médico.', { note: 'Uma mulher é *лі́карка*.' }),
    word('vodii', 'noun', 'воді́й', 'motorista', 'Воді́й уже́ чека́є.', 'O motorista já está à espera.'),
    word('lyst', 'noun', 'лист', 'carta, mensagem', 'Я пишу́ лист коле́зі.', 'Estou a escrever uma mensagem a um colega.', { note: 'Também quer dizer «folha de árvore».' }),
    word('kompiuter', 'noun', 'комп’ю́тер', 'computador', 'Комп’ю́тер не працю́є.', 'O computador não funciona.'),

    word('pratsiuvaty', 'verb', 'працюва́ти', 'trabalhar, funcionar', 'Я працю́ю вдо́ма.', 'Trabalho em casa.'),
    word('pysaty', 'verb', 'писа́ти', 'escrever', 'Що ти пи́шеш?', 'O que estás a escrever?'),
    word('pochynaty', 'verb', 'почина́ти', 'começar', 'Ми почина́ємо о дев’я́тій.', 'Começamos às nove.'),
    word('zakinchuvaty', 'verb', 'закі́нчувати', 'acabar', 'Я закі́нчую о шо́стій.', 'Acabo às seis.'),
    word('dopomahaty', 'verb', 'допомага́ти', 'ajudar', 'Коле́ги мені́ допомага́ють.', 'Os colegas ajudam-me.'),

    word('novyi', 'adj', 'нови́й', 'novo', 'Це наш нови́й коле́га.', 'Este é o nosso novo colega.', { alts: ['нова́', 'нове́'] }),
    word('tsikavyi', 'adj', 'ціка́вий', 'interessante', 'Яка́ ціка́ва робо́та!', 'Que trabalho tão interessante!', { alts: ['ціка́ва', 'ціка́ве'] }),
    word('vazhkyi', 'adj', 'важки́й', 'difícil, pesado', 'Це був важки́й день.', 'Foi um dia difícil.', { alts: ['важка́', 'важке́'] }),
    word('zavzhdy', 'adv', 'за́вжди', 'sempre', 'Він за́вжди допомага́є.', 'Ele ajuda sempre.'),
    word('chasto', 'adv', 'ча́сто', 'muitas vezes', 'Я ча́сто працю́ю вдо́ма.', 'Trabalho muitas vezes em casa.'),
  ],
  phrases: [
    phrase('kym-pratsiuiete', 'Ким ви працю́єте?', 'O que faz na vida?', 'Ким ви працю́єте? – Я вчи́тель.', '– O que faz na vida? – Sou professor.', { note: 'À letra: «Como quem trabalha?»' }),
    phrase('u-mene-zustrich', 'У ме́не зу́стріч о деся́тій.', 'Tenho uma reunião às dez.', 'Я не мо́жу, у ме́не зу́стріч о деся́тій.', 'Não posso, tenho uma reunião às dez.'),
    phrase('dopomozhit', 'Допоможі́ть мені́, будь ла́ска.', 'Ajude-me, por favor.', 'Я не розумі́ю. Допоможі́ть мені́, будь ла́ска.', 'Não percebo. Ajude-me, por favor.'),
    phrase('harnoho-dnia', 'Га́рного дня!', 'Bom dia para si! (ao despedir-se)', 'Дя́кую за допомо́гу. Га́рного дня!', 'Obrigado pela ajuda. Tenha um bom dia!'),
  ],
  saying: saying('ochi', 'О́чі боя́ться, а ру́ки ро́блять.', 'O que custa é começar.', 'Робо́ти бага́то, але́ о́чі боя́ться, а ру́ки ро́блять.', 'Há muito que fazer, mas o que custa é começar.', { note: 'À letra: «Os olhos têm medo, mas as mãos fazem».' }),
  slang: [
    slang('shef', 'friendly', 'шеф', 'patrão, chefe', 'Шеф сього́дні до́брий.', 'O patrão hoje está bem-disposto.'),
    slang('zaparka', 'friendly', 'запа́рка', 'sufoco, muito trabalho', 'У нас на робо́ті запа́рка.', 'No trabalho andamos num sufoco.'),
  ],
  grammar: {
    title: 'O instrumental: com quem, com quê, como quem',
    body: [
      'O instrumental diz com quem ou com que instrumento se faz algo. Já o conhece de *ка́ва з молоко́м*.',
      'Masculinos e neutros: *-ом* ou *-ем*. *Брат – з бра́том*, *лі́кар – з лі́карем*.',
      'Femininos: *-ою* ou *-ею*. *Сестра́ – із сестро́ю*, *карто́пля – з карто́плею*.',
      'Para um instrumento não se põe *з*: *Я пишу́ ру́чкою.* – «Escrevo com uma caneta.»',
      'A profissão também vai para o instrumental depois de *працюва́ти* e, no passado e no futuro, de *бу́ти*: *Він працю́є лі́карем. Він був лі́карем.*',
      'As horas dizem-se com *о* ou *об*: *о дев’я́тій*, *об одина́дцятій*.',
    ],
    tense: 'present',
    verbs: ['працюва́ти', 'писа́ти'],
    tables: [{ title: 'Com quem?', rows: [['comigo', 'зі мно́ю'], ['contigo', 'з тобо́ю'], ['com ele', 'з ним'], ['com ela', 'з не́ю'], ['connosco', 'з на́ми'], ['com o senhor, convosco', 'з ва́ми'], ['com eles', 'з ни́ми']] }],
    gaps: [
      gap(1, 'Я працю́ю ___.', 'лі́карем', 'Trabalho como médico.', 'лі́кар'),
      gap(2, 'Вона́ працю́є ___.', 'вчи́телькою', 'Ela trabalha como professora.', 'вчи́телька'),
      gap(3, 'Я живу́ з ___.', 'бра́том', 'Vivo com o meu irmão.', 'брат'),
      gap(4, 'Чай із ___.', 'цу́кром', 'Chá com açúcar.', 'цу́кор'),
      gap(5, 'Ді́ти гово́рять із ___.', 'ма́мою', 'As crianças falam com a mãe.', 'ма́ма'),
      gap(6, 'Він говори́в зі ___.', 'мно́ю', 'Ele falou comigo.', 'я'),
      gap(7, 'Мо́жна з ___?', 'тобо́ю', 'Posso ir contigo?', 'ти'),
      gap(8, 'Ми ___ в о́фісі.', 'працю́ємо', 'Trabalhamos no escritório.', 'працюва́ти'),
      gap(9, 'Я ___ лист.', 'пишу́', 'Estou a escrever uma carta.', 'писа́ти'),
      gap(10, 'Що ви ___?', 'пи́шете', 'O que está a escrever?', 'писа́ти'),
    ],
  },
  conversation: [
    them('До́брий день! Ви наш нови́й коле́га?', 'Bom dia! É o nosso novo colega?'),
    write('Diga que sim e que é um prazer.', 'Так, ду́же приє́мно', 'Так, приє́мно', 'Ду́же приє́мно', 'Так! Ду́же приє́мно'),
    them('А ким ви працюва́ли в Португа́лії?', 'E em que trabalhava em Portugal?'),
    pick('Diga que trabalhava como professor.', 'Я працюва́в учи́телем.', 'Я працюва́в учи́тель.', 'Я працю́ю з учи́телем.'),
    them('Ціка́во! Ось ваш комп’ю́тер.', 'Interessante! Aqui está o seu computador.'),
    write('Diga que o computador não funciona.', 'Комп’ю́тер не працю́є', 'Він не працю́є', 'Ви́бачте, комп’ю́тер не працю́є'),
    them('Ой! Я вам допоможу́. Ми почина́ємо о дев’я́тій.', 'Ai! Eu ajudo-o. Começamos às nove.'),
    pick('Pergunte a que horas acabam.', 'А коли́ ми закі́нчуємо?', 'А коли́ ми почина́ємо?', 'А де ми працю́ємо?'),
    them('О шо́стій. Га́рного дня!', 'Às seis. Tenha um bom dia!'),
    write('Agradeça e deseje o mesmo.', 'Дя́кую, і вам га́рного дня', 'Дя́кую, га́рного дня', 'Дя́кую, і вам', 'Га́рного дня', 'Дя́кую, вам тако́ж', 'Дя́кую, навза́єм'),
  ],
}
