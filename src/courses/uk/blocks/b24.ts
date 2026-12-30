import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(24)

export const b24: Block = {
  id: 24,
  level: 5,
  title: 'Natureza e ambiente',
  words: [
    word('pryroda', 'noun', 'приро́да', 'natureza', 'У вихідні́ ми ї́здимо на приро́ду.', 'Ao fim de semana vamos para o campo.'),
    word('lis', 'noun', 'ліс', 'floresta', 'У лі́сі ти́хо.', 'Na floresta há silêncio.', { note: 'Em *до лі́су* o *і* mantém-se.' }),
    word('richka', 'noun', 'рі́чка', 'rio', 'Рі́чка тече́ до мо́ря.', 'O rio corre para o mar.', { alts: ['ріка́'] }),
    word('ozero', 'noun', 'о́зеро', 'lago', 'О́зеро взи́мку замерза́є.', 'O lago gela no inverno.'),
    word('derevo', 'noun', 'де́рево', 'árvore', 'Ми посади́ли де́рево.', 'Plantámos uma árvore.'),

    word('pole', 'noun', 'по́ле', 'campo', 'Навко́ло – поля́ со́няшників.', 'À volta há campos de girassóis.'),
    word('nebo', 'noun', 'не́бо', 'céu', 'Не́бо сього́дні чи́сте.', 'O céu hoje está limpo.', { note: 'O azul da bandeira é o céu e o amarelo é o trigo.' }),
    word('zemlia', 'noun', 'земля́', 'terra', 'Тут ду́же родю́ча земля́.', 'Aqui a terra é muito fértil.'),
    word('povitria', 'noun', 'пові́тря', 'ar', 'У го́рах сві́же пові́тря.', 'Na montanha o ar é puro.'),
    word('ptakh', 'noun', 'птах', 'pássaro', 'Чу́єш, як співа́ють птахи́?', 'Ouves os pássaros a cantar?', { alts: ['пта́шка'] }),

    word('smittia', 'noun', 'сміття́', 'lixo', 'Ви́неси сміття́, будь ла́ска.', 'Leva o lixo, por favor.'),
    word('zirka', 'noun', 'зі́рка', 'estrela', 'Скі́льки зіро́к на не́бі!', 'Tantas estrelas no céu!'),
    word('selo', 'noun', 'село́', 'aldeia', 'Улі́тку ді́ти в селі́.', 'No verão as crianças estão na aldeia.'),
    word('berehty', 'verb', 'берегти́', 'cuidar de, poupar', 'Бережи́ себе́!', 'Cuida de ti!', { note: '*Бережи́ себе́!* é uma despedida muito comum.' }),
    word('rosty', 'verb', 'рости́', 'crescer', 'Ді́ти росту́ть ду́же шви́дко.', 'As crianças crescem muito depressa.'),

    word('zbyraty', 'verb', 'збира́ти', 'apanhar, juntar', 'Восени́ ми збира́ємо гриби́.', 'No outono apanhamos cogumelos.'),
    word('ruinuvaty', 'verb', 'руйнува́ти', 'destruir', 'Не мо́жна руйнува́ти ліс.', 'Não se pode destruir a floresta.'),
    word('chystyi', 'adj', 'чи́стий', 'limpo', 'Вода́ тут чи́ста.', 'A água aqui é limpa.', { alts: ['чи́ста', 'чи́сте'] }),
    word('brudnyi', 'adj', 'брудни́й', 'sujo', 'Рі́чка ста́ла брудно́ю.', 'O rio ficou sujo.', { alts: ['брудна́', 'брудне́'] }),
    word('dykyi', 'adj', 'ди́кий', 'selvagem', 'Це ди́кий пляж.', 'É uma praia selvagem.', { alts: ['ди́ка', 'ди́ке'] }),
  ],
  phrases: [
    phrase('berezhy-sebe', 'Бережи́ себе́!', 'Cuida de ti!', 'Щасли́вої доро́ги! Бережи́ себе́!', 'Boa viagem! Cuida de ti!'),
    phrase('na-svizhomu', 'Ході́мо на сві́же пові́тря!', 'Vamos apanhar ar!', 'Тут ду́шно. Ході́мо на сві́же пові́тря!', 'Está abafado aqui. Vamos apanhar ar!'),
    phrase('yaka-krasa', 'Яка́ краса́!', 'Que beleza!', 'Подиви́ся на го́ри! Яка́ краса́!', 'Olha para as montanhas! Que beleza!'),
    phrase('ne-smity', 'Не сміті́ть, будь ла́ска.', 'Não deitem lixo para o chão, por favor.', 'Це запові́дник. Не сміті́ть, будь ла́ска.', 'Isto é uma reserva natural. Não deitem lixo para o chão, por favor.'),
  ],
  saying: saying('yabluko', 'Я́блуко від я́блуні недале́ко па́дає.', 'Filho de peixe sabe nadar.', 'Він теж музика́нт, як ба́тько. Я́блуко від я́блуні недале́ко па́дає.', 'Também é músico, como o pai. Filho de peixe sabe nadar.', { note: 'À letra: «A maçã não cai longe da macieira».' }),
  slang: [
    slang('shashlyky', 'friendly', 'на шашлики́', 'churrascada (ir a uma)', 'У субо́ту ї́демо на шашлики́!', 'No sábado vamos a uma churrascada!', { note: '*Шашли́к* é carne grelhada em espetadas, prato obrigatório de qualquer passeio ao campo.' }),
    slang('dubak', 'friendly', 'дуба́к', 'frio de rachar', 'На ву́лиці таки́й дуба́к!', 'Está um frio de rachar lá fora!'),
  ],
  grammar: {
    title: 'Foi feito: -но e -то',
    body: [
      'Para dizer que algo foi feito sem dizer por quem, o ucraniano tem uma forma própria em *-но* ou *-то*: *Магази́н зачи́нено.* – «A loja está fechada.»',
      'Vê-a em cartazes e notícias: *відчи́нено, зачи́нено, заборо́нено, про́дано*.',
      'Esta forma nunca muda. Aquilo que se fez vai no acusativo: *Шко́лу збудо́вано.* – «A escola foi construída.»',
      'Na conversa é mais comum usar «eles» sem sujeito: *Тут збудува́ли шко́лу.* – «Construíram aqui uma escola.»',
      'Como adjetivo, a palavra concorda: *відчи́нений магази́н, відчи́нена шко́ла, відчи́нене вікно́*.',
      'Forma-se quase sempre a partir do verbo do segundo tipo: *зроби́ти – зро́блено, написа́ти – напи́сано*.',
    ],
    gaps: [
      gap(1, 'Магази́н ___. Прихо́дьте за́втра.', 'зачи́нено', 'A loja está fechada. Venha amanhã.', 'зачини́ти', ['зачи́нений']),
      gap(2, 'Пали́ти ___.', 'заборо́нено', 'É proibido fumar.', 'заборони́ти'),
      gap(3, 'Усе́ вже ___, відпочива́й.', 'зро́блено', 'Já está tudo feito, descansa.', 'зроби́ти'),
      gap(4, 'Тут ___, що ціна́ сто гри́вень.', 'напи́сано', 'Aqui está escrito que o preço é cem hryvnias.', 'написа́ти'),
      gap(5, 'Вікно́ ___, тому́ хо́лодно.', 'відчи́нене', 'A janela está aberta, por isso está frio.', 'відчи́нений', ['відчи́нено']),
      gap(6, 'Кварти́ру вже ___.', 'про́дано', 'O apartamento já foi vendido.', 'прода́ти'),
      gap(7, 'Восени́ ми ___ гриби́.', 'збира́ємо', 'No outono apanhamos cogumelos.', 'збира́ти'),
      gap(8, '___ себе́! (ти)', 'Бережи́', 'Cuida de ti!', 'берегти́'),
      gap(9, 'Де́рево ___ бі́ля рі́чки.', 'росте́', 'A árvore cresce junto ao rio.', 'рости́'),
      gap(10, 'У ___ ти́хо.', 'лі́сі', 'Na floresta há silêncio.', 'ліс'),
    ],
  },
  conversation: [
    them('Подиви́ся, яки́й ліс!', 'Olha que floresta!'),
    write('Diga: que beleza!', 'Яка́ краса́', 'Так, яка́ краса́', 'Яка́ краса́! Ду́же га́рно'),
    them('Улі́тку ми тут збира́ємо гриби́.', 'No verão apanhamos aqui cogumelos.'),
    pick('Pergunte se aqui é permitido.', 'А це тут не заборо́нено?', 'А це тут не напи́сано?', 'А це тут не про́дано?'),
    them('Ні, мо́жна. Але́ сміти́ти не мо́жна!', 'Não, pode-se. Mas não se pode deitar lixo!'),
    pick('Diga que tem razão, há que cuidar da natureza.', 'Ма́єш ра́цію, приро́ду тре́ба берегти́.', 'Ма́єш ра́цію, приро́ду тре́ба руйнува́ти.', 'Не зго́дна, сміття́ потрі́бне.'),
    them('Он там є о́зеро. Вода́ чи́ста.', 'Ali há um lago. A água é limpa.'),
    write('Pergunte se se pode nadar lá.', 'Там мо́жна пла́вати', 'А там мо́жна пла́вати', 'А мо́жна там пла́вати', 'Мо́жна там пла́вати', 'Там мо́жна купа́тися', 'Тут мо́жна купа́тися', 'А там мо́жна купа́тися'),
    them('Мо́жна, але́ вода́ холо́дна!', 'Pode-se, mas a água é fria!'),
    write('Diga que não faz mal e proponha irem.', 'Нічо́го, ході́мо', 'Нічо́го! Ході́мо', 'Нічо́го, дава́й', 'Нічо́го, погна́ли', 'Нічо́го стра́шного, ході́мо'),
  ],
}
