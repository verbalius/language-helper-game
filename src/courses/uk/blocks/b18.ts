import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(18)

export const b18: Block = {
  id: 18,
  level: 4,
  title: 'Documentos e serviços',
  words: [
    word('dokument', 'noun', 'докуме́нт', 'documento', 'Покажі́ть, будь ла́ска, ва́ші докуме́нти.', 'Mostre os seus documentos, por favor.'),
    word('pidpys', 'noun', 'пі́дпис', 'assinatura', 'Тут тре́ба ваш пі́дпис.', 'É precisa a sua assinatura aqui.'),
    word('bank', 'noun', 'банк', 'banco', 'Банк працю́є до п’я́тої.', 'O banco está aberto até às cinco.'),
    word('kartka', 'noun', 'ка́ртка', 'cartão', 'Я загуби́ла ка́ртку.', 'Perdi o cartão.'),
    word('poshta', 'noun', 'по́шта', 'correio', 'По́шта за ро́гом.', 'Os correios são ao virar da esquina.'),

    word('posylka', 'noun', 'поси́лка', 'encomenda', 'Ва́ша поси́лка вже на по́шті.', 'A sua encomenda já está nos correios.'),
    word('cherha', 'noun', 'че́рга', 'fila', 'Хто оста́нній у че́рзі?', 'Quem é o último da fila?', { note: 'Ao chegar, pergunta-se *Хто оста́нній?* e fica-se atrás dessa pessoa.' }),
    word('zaiava', 'noun', 'зая́ва', 'requerimento', 'Напиші́ть зая́ву.', 'Preencha um requerimento.'),
    word('adresa', 'noun', 'адре́са', 'morada', 'Яка́ ва́ша адре́са?', 'Qual é a sua morada?'),
    word('nomer', 'noun', 'но́мер', 'número', 'Запиши́ мій но́мер.', 'Aponta o meu número.'),

    word('prizvyshche', 'noun', 'прі́звище', 'apelido', 'Як ва́ше прі́звище?', 'Qual é o seu apelido?'),
    word('zapovnyty', 'verb', 'запо́внити', 'preencher', 'Запо́вніть, будь ла́ска, цю фо́рму.', 'Preencha este formulário, por favor.'),
    word('pidpysaty', 'verb', 'підписа́ти', 'assinar', 'Де мені́ підписа́ти?', 'Onde assino?'),
    word('otrymaty', 'verb', 'отри́мати', 'receber', 'Я хо́чу отри́мати поси́лку.', 'Quero levantar uma encomenda.'),
    word('platyty', 'verb', 'плати́ти', 'pagar', 'Де тут мо́жна плати́ти?', 'Onde se paga aqui?'),

    word('musyty', 'verb', 'му́сити', 'ter de', 'Я му́шу йти.', 'Tenho de ir.'),
    word('mozhna', 'adv', 'мо́жна', 'pode-se', 'Тут мо́жна пали́ти?', 'Pode-se fumar aqui?'),
    word('ne-mozhna', 'adv', 'не мо́жна', 'não se pode', 'Тут не мо́жна пали́ти.', 'Aqui não se pode fumar.'),
    word('potribnyi', 'adj', 'потрі́бний', 'necessário', 'Мені́ потрі́бна ва́ша допомо́га.', 'Preciso da sua ajuda.', { alts: ['потрі́бна', 'потрі́бне'] }),
    word('bezkoshtovno', 'adv', 'безкошто́вно', 'grátis', 'Для діте́й безкошто́вно.', 'Para crianças é grátis.'),
  ],
  phrases: [
    phrase('khto-ostannii', 'Хто оста́нній?', 'Quem é o último?', 'До́брий день! Хто оста́нній? – Я.', '– Bom dia! Quem é o último? – Sou eu.'),
    phrase('napyshit', 'Напиші́ть, будь ла́ска.', 'Escreva, por favor.', 'Я не розумі́ю. Напиші́ть, будь ла́ска.', 'Não percebo. Escreva, por favor.'),
    phrase('yaki-dokumenty', 'Які́ докуме́нти потрі́бні?', 'Que documentos são precisos?', 'Ви́бачте, які́ докуме́нти потрі́бні?', 'Desculpe, que documentos são precisos?'),
    phrase('koly-bude', 'Коли́ це бу́де гото́во?', 'Quando está pronto?', 'Дя́кую. А коли́ це бу́де гото́во?', 'Obrigado. E quando está pronto?'),
  ],
  saying: saying('sim-raz', 'Сім раз відмі́ряй, а раз відрі́ж.', 'Mais vale prevenir do que remediar.', 'Не поспіша́й підпи́сувати! Сім раз відмі́ряй, а раз відрі́ж.', 'Não tenhas pressa de assinar! Pensa bem primeiro.', { note: 'À letra: «Mede sete vezes e corta uma».' }),
  slang: [
    slang('blat', 'friendly', 'по бла́ту', 'por cunha', 'Він отри́мав робо́ту по бла́ту.', 'Ele arranjou o emprego por cunha.'),
    slang('vynosyty-mozok', 'rude', 'вино́сити мо́зок', 'dar cabo da cabeça', 'Не вино́сь мені́ мо́зок!', 'Não me dês cabo da cabeça!', { note: 'À letra: «levar o cérebro para fora».' }),
  ],
  grammar: {
    title: 'Poder, dever e precisar',
    body: [
      'As palavras *мо́жна, не мо́жна, тре́ба* não mudam. Seguem-se do infinitivo: *Тут мо́жна сиді́ти.*',
      'A pessoa, se for dita, vai no dativo: *Мені́ тре́ба йти.* – *Вам не мо́жна встава́ти.*',
      '*Му́сити* é mais forte e conjuga-se: *му́шу, му́сиш, му́сить*. *Я му́шу працюва́ти.* – «Tenho mesmo de trabalhar.»',
      '*Пови́нен* também é «dever», mas muda com o género: *він пови́нен, вона́ пови́нна, вони́ пови́нні*.',
      'Para precisar de uma coisa, use *потрі́бний*, que concorda com ela: *Мені́ потрі́бен па́спорт, потрі́бна ру́чка, потрі́бні докуме́нти.*',
      'No passado e no futuro, junte *було́* e *бу́де*: *Тре́ба було́ спита́ти.*',
    ],
    tense: 'present',
    verbs: ['му́сити', 'плати́ти'],
    gaps: [
      gap(1, 'Тут не ___ пали́ти.', 'мо́жна', 'Aqui não se pode fumar.', 'pode-se'),
      gap(2, 'Мені́ ___ підписа́ти докуме́нт.', 'тре́ба', 'Preciso de assinar o documento.', 'é preciso', ['потрі́бно']),
      gap(3, 'Я ___ йти, ви́бачте.', 'му́шу', 'Tenho de ir, desculpe.', 'му́сити'),
      gap(4, 'Ти ___ відпочива́ти!', 'му́сиш', 'Tens de descansar!', 'му́сити'),
      gap(5, 'Мені́ ___ ва́ша адре́са.', 'потрі́бна', 'Preciso da sua morada.', 'потрі́бний'),
      gap(6, 'Вам ___ ці докуме́нти?', 'потрі́бні', 'Precisa destes documentos?', 'потрі́бний'),
      gap(7, 'Вона́ ___ прийти́ за́втра.', 'пови́нна', 'Ela deve vir amanhã.', 'пови́нен'),
      gap(8, '___ тре́ба чека́ти годи́ну. (ви)', 'Вам', 'Tem de esperar uma hora.', 'ви'),
      gap(9, 'Я ___ ка́рткою.', 'плачу́', 'Pago com cartão.', 'плати́ти'),
      gap(10, 'Учо́ра тре́ба ___ чека́ти дві годи́ни.', 'було́', 'Ontem foi preciso esperar duas horas.', 'бу́ти'),
    ],
  },
  conversation: [
    them('До́брий день, слу́хаю вас.', 'Bom dia, faça favor.'),
    write('Diga que quer levantar uma encomenda.', 'Я хо́чу отри́мати поси́лку', 'До́брий день! Я хо́чу отри́мати поси́лку', 'Хо́чу отри́мати поси́лку', 'До́брий день, я хо́чу отри́мати поси́лку', 'Я хо́чу забра́ти поси́лку', 'Хо́чу забра́ти поси́лку'),
    them('Ваш докуме́нт, будь ла́ска.', 'O seu documento, por favor.'),
    pick('Entregue o passaporte.', 'Ось мій па́спорт.', 'Ось моя́ соро́чка.', 'Де ваш па́спорт?'),
    them('Дя́кую. Запо́вніть цю фо́рму.', 'Obrigado. Preencha este formulário.'),
    write('Pergunte onde assina.', 'Де мені́ підписа́ти', 'А де мені́ підписа́ти', 'Де підписа́ти', 'А де підписа́ти'),
    them('Ось тут, унизу́.', 'Aqui, em baixo.'),
    pick('Pergunte se tem de pagar.', 'Мені́ тре́ба плати́ти?', 'Я тре́ба плати́ти?', 'Мені́ му́шу плати́ти?'),
    them('Ні, це безкошто́вно. Ось ва́ша поси́лка.', 'Não, é grátis. Aqui está a sua encomenda.'),
    write('Agradeça e deseje um bom dia.', 'Дя́кую, га́рного дня', 'Дя́кую! Га́рного дня', 'Дя́кую, до поба́чення', 'Дя́кую'),
  ],
}
