import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(4)

export const b04: Block = {
  id: 4,
  level: 1,
  title: 'Na loja',
  words: [
    word('mahazyn', 'noun', 'магази́н', 'loja', 'Магази́н уже́ відчи́нено.', 'A loja já está aberta.', { alts: ['крамни́ця'] }),
    word('rynok', 'noun', 'ри́нок', 'mercado', 'Цей ри́нок ду́же стари́й.', 'Este mercado é muito antigo.', { alts: ['база́р'] }),
    word('hroshi', 'noun', 'гро́ші', 'dinheiro', 'Де мої́ гро́ші?', 'Onde está o meu dinheiro?', { note: 'Só existe no plural.' }),
    word('tsina', 'noun', 'ціна́', 'preço', 'Яка́ ціна́?', 'Qual é o preço?'),
    word('pokupka', 'noun', 'поку́пка', 'compra', 'Це до́бра поку́пка.', 'É uma boa compra.'),

    word('yabluko', 'noun', 'я́блуко', 'maçã', 'Я́блука ду́же смачні́.', 'As maçãs são muito boas.'),
    word('kartoplia', 'noun', 'карто́пля', 'batata, batatas', 'Скі́льки кошту́є карто́пля?', 'Quanto custam as batatas?', { note: 'Usa-se no singular, mesmo para um saco cheio.' }),
    word('miaso', 'noun', 'м’я́со', 'carne', 'Я не люблю́ м’я́со.', 'Não gosto de carne.'),
    word('ryba', 'noun', 'ри́ба', 'peixe', 'Ця ри́ба сві́жа?', 'Este peixe é fresco?'),
    word('syr', 'noun', 'сир', 'queijo', 'Да́йте, будь ла́ска, сир.', 'Dê-me queijo, por favor.', { note: 'É também o requeijão, muito usado em doces.' }),

    word('kupuvaty', 'verb', 'купува́ти', 'comprar', 'Я купу́ю хліб щодня́.', 'Compro pão todos os dias.'),
    word('koshtuvaty', 'verb', 'коштува́ти', 'custar', 'Це кошту́є сто гри́вень.', 'Isto custa cem hryvnias.', { note: 'A moeda da Ucrânia chama-se *гри́вня*.' }),
    word('shukaty', 'verb', 'шука́ти', 'procurar', 'Що ви шука́єте?', 'O que procura?'),
    word('maty', 'verb', 'ма́ти', 'ter', 'Я ма́ю ка́ртку.', 'Tenho cartão.', { note: 'Quer dizer o mesmo que *у ме́не є*.' }),
    word('khotity', 'verb', 'хоті́ти', 'querer', 'Що ти хо́чеш?', 'O que queres?'),

    word('skilky', 'other', 'скі́льки', 'quanto, quantos', 'Скі́льки це кошту́є?', 'Quanto custa isto?'),
    word('bahato', 'adv', 'бага́то', 'muito, muitos', 'Тут бага́то люде́й.', 'Há aqui muita gente.', { note: '*Бага́то* é quantidade; *ду́же* é intensidade: *ду́же до́брий*.' }),
    word('dorohyi', 'adj', 'дороги́й', 'caro', 'Сир сього́дні дороги́й.', 'O queijo está caro hoje.', { alts: ['дорога́', 'дороге́'] }),
    word('deshevyi', 'adj', 'деше́вий', 'barato', 'Це деше́вий магази́н.', 'Esta loja é barata.', { alts: ['деше́ва', 'деше́ве'] }),
    word('svizhyi', 'adj', 'сві́жий', 'fresco', 'Хліб сві́жий?', 'O pão é fresco?', { alts: ['сві́жа', 'сві́же'] }),
  ],
  phrases: [
    phrase('skilky-koshtuie', 'Скі́льки це кошту́є?', 'Quanto custa isto?', 'Ви́бачте, скі́льки це кошту́є?', 'Desculpe, quanto custa isto?'),
    phrase('daite', 'Да́йте, будь ла́ска, кілогра́м я́блук.', 'Dê-me um quilo de maçãs, por favor.', 'До́брий день! Да́йте, будь ла́ска, кілогра́м я́блук.', 'Bom dia! Dê-me um quilo de maçãs, por favor.'),
    phrase('kartkoiu', 'Мо́жна ка́рткою?', 'Posso pagar com cartão?', 'Сто гри́вень. – Мо́жна ка́рткою?', '– Cem hryvnias. – Posso pagar com cartão?'),
    phrase('tse-vse', 'Це все, дя́кую.', 'É tudo, obrigado.', 'Щось ще? – Це все, дя́кую.', '– Mais alguma coisa? – É tudo, obrigado.'),
  ],
  saying: saying('kota', 'Не купу́й кота́ в мішку́.', 'Não compres gato por lebre.', 'Споча́тку подиви́ся! Не купу́й кота́ в мішку́.', 'Vê primeiro! Não compres gato por lebre.', { note: 'À letra: «Não compres um gato dentro de um saco».' }),
  slang: [
    slang('babky', 'rude', 'ба́бки', 'guito, massa', 'У ме́не зо́всім нема́є ба́бок.', 'Não tenho guito nenhum.', { note: 'À letra: «avozinhas». Entre amigos só.' }),
    slang('khaliava', 'friendly', 'халя́ва', 'borla', 'О, халя́ва! Я люблю́ халя́ву.', 'Olha, à borla! Adoro borlas.'),
  ],
  grammar: {
    title: 'O acusativo: o que compro, o que vejo',
    body: [
      'Em ucraniano, a terminação mostra o papel da palavra na frase. A cada papel chama-se «caso». O acusativo é o caso daquilo que se compra, vê ou quer.',
      'Os femininos em *-а* e *-я* mudam sempre: *-а* passa a *-у*, *-я* passa a *-ю*. *Це ка́ва.* – *Я п’ю ка́ву.*',
      'Masculinos e neutros que são coisas ficam iguais: *Я купу́ю хліб і молоко́.*',
      'Nos masculinos que são pessoas ou animais junta-se *-а* ou *-я*: *брат* – *Я люблю́ бра́та.*',
      'Os verbos em *-ува́ти* perdem *-ва-* no presente: *купува́ти – купу́ю, купу́єш*.',
      'Depois de 2, 3 e 4 vem o plural: *дві гри́вні*. A partir de 5, uma forma especial: *п’ять гри́вень*.',
    ],
    tense: 'present',
    verbs: ['купува́ти', 'хоті́ти'],
    tables: [{ title: 'Números', rows: [['1, 2, 3', 'оди́н, два, три'], ['4, 5, 6', 'чоти́ри, п’ять, шість'], ['7, 8, 9', 'сім, ві́сім, де́в’ять'], ['10', 'де́сять'], ['20, 50', 'два́дцять, п’ятдеся́т'], ['100, 1000', 'сто, ти́сяча']] }],
    gaps: [
      gap(1, 'Я п’ю ___.', 'ка́ву', 'Bebo café.', 'ка́ва'),
      gap(2, 'Ми купу́ємо ___.', 'карто́плю', 'Compramos batatas.', 'карто́пля'),
      gap(3, 'Я люблю́ ___.', 'ри́бу', 'Gosto de peixe.', 'ри́ба'),
      gap(4, 'Він шука́є ___.', 'бра́та', 'Ele procura o irmão.', 'брат'),
      gap(5, 'Да́йте, будь ла́ска, ___.', 'хліб', 'Dê-me pão, por favor.', 'хліб', ['хлі́ба']),
      gap(6, 'Я ___ сир.', 'купу́ю', 'Estou a comprar queijo.', 'купува́ти'),
      gap(7, 'Скі́льки ___ м’я́со?', 'кошту́є', 'Quanto custa a carne?', 'коштува́ти'),
      gap(8, 'Я ___ чай.', 'хо́чу', 'Quero chá.', 'хоті́ти'),
      gap(9, 'Що ви ___?', 'хо́чете', 'O que deseja?', 'хоті́ти'),
      gap(10, 'Я зна́ю твою́ ___.', 'сестру́', 'Conheço a tua irmã.', 'сестра́'),
    ],
  },
  conversation: [
    them('До́брий день! Що ви хо́чете?', 'Bom dia! O que deseja?'),
    pick('Peça um quilo de maçãs, por favor.', 'Да́йте, будь ла́ска, кілогра́м я́блук.', 'Да́йте, будь ла́ска, кілогра́м ри́би.', 'Ось ваш кілогра́м я́блук.'),
    them('Ось, ду́же сві́жі. Щось ще?', 'Aqui tem, muito frescas. Mais alguma coisa?'),
    write('Pergunte quanto custa o queijo.', 'Скі́льки кошту́є сир', 'А скі́льки кошту́є сир', 'Яка́ ціна́ на сир'),
    them('Сто п’ятдеся́т гри́вень.', 'Cento e cinquenta hryvnias.'),
    pick('Diga que é caro e que é tudo.', 'Це до́рого. Це все, дя́кую.', 'Це деше́во. Да́йте сир.', 'Це до́рого. Да́йте ще ри́бу.'),
    them('До́бре. З вас со́рок гри́вень.', 'Muito bem. São quarenta hryvnias.'),
    write('Pergunte se pode pagar com cartão.', 'Мо́жна ка́рткою', 'А мо́жна ка́рткою', 'Ка́рткою мо́жна', 'Мо́жна заплати́ти ка́рткою', 'Мо́жна плати́ти ка́рткою', 'Мо́жу заплати́ти ка́рткою'),
    them('Так, звича́йно.', 'Sim, claro.'),
    write('Agradeça e despeça-se.', 'Дя́кую, до поба́чення', 'До поба́чення', 'Дя́кую! До поба́чення'),
  ],
}
