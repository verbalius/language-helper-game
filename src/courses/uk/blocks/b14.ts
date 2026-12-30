import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(14)

export const b14: Block = {
  id: 14,
  level: 3,
  title: 'Roupa e compras',
  words: [
    word('odiah', 'noun', 'о́дяг', 'roupa', 'Мені́ тре́ба те́плий о́дяг.', 'Preciso de roupa quente.'),
    word('sorochka', 'noun', 'соро́чка', 'camisa', 'Ця соро́чка тобі́ пасу́є.', 'Esta camisa fica-te bem.'),
    word('shtany', 'noun', 'штани́', 'calças', 'Ці штани́ замалі́.', 'Estas calças são pequenas de mais.', { note: 'Só existe no plural, como em português.' }),
    word('suknia', 'noun', 'су́кня', 'vestido', 'Яка́ га́рна су́кня!', 'Que vestido tão bonito!'),
    word('kurtka', 'noun', 'ку́ртка', 'casaco, blusão', 'Візьми́ ку́ртку, хо́лодно.', 'Leva o casaco, está frio.'),

    word('vzuttia', 'noun', 'взуття́', 'calçado', 'Зніма́йте взуття́, будь ла́ска.', 'Tire os sapatos, por favor.'),
    word('shapka', 'noun', 'ша́пка', 'gorro', 'Де моя́ ша́пка?', 'Onde está o meu gorro?'),
    word('rozmir', 'noun', 'ро́змір', 'tamanho', 'Яки́й у вас ро́змір?', 'Qual é o seu tamanho?'),
    word('bilyi', 'adj', 'бі́лий', 'branco', 'Бі́ла соро́чка в ша́фі.', 'A camisa branca está no armário.', { alts: ['бі́ла', 'бі́ле'] }),
    word('chornyi', 'adj', 'чо́рний', 'preto', 'У вас є чо́рна?', 'Tem em preto?', { alts: ['чо́рна', 'чо́рне'] }),

    word('chervonyi', 'adj', 'черво́ний', 'vermelho', 'Їй подо́бається черво́ний ко́лір.', 'Ela gosta de vermelho.', { alts: ['черво́на', 'черво́не'] }),
    word('synii', 'adj', 'си́ній', 'azul-escuro', 'Я шука́ю си́ні штани́.', 'Procuro umas calças azuis.', { alts: ['си́ня', 'си́нє'], note: 'O azul-claro tem outro nome: *блаки́тний*.' }),
    word('zelenyi', 'adj', 'зеле́ний', 'verde', 'Мені́ бі́льше подо́бається зеле́на.', 'Gosto mais da verde.', { alts: ['зеле́на', 'зеле́не'] }),
    word('dovhyi', 'adj', 'до́вгий', 'comprido, longo', 'Ця су́кня задо́вга.', 'Este vestido é comprido de mais.', { alts: ['до́вга', 'до́вге'] }),
    word('korotkyi', 'adj', 'коро́ткий', 'curto', 'Улі́тку я ношу́ коро́ткі штани́.', 'No verão uso calções.', { alts: ['коро́тка', 'коро́тке'] }),

    word('nosyty', 'verb', 'носи́ти', 'usar, trazer', 'Він за́вжди но́сить чо́рне.', 'Ele anda sempre de preto.'),
    word('miriaty', 'verb', 'мі́ряти', 'experimentar, medir', 'Мо́жна мі́ряти?', 'Posso experimentar?'),
    word('bilshe', 'adv', 'бі́льше', 'mais', 'Я хо́чу бі́льше!', 'Quero mais!'),
    word('menshe', 'adv', 'ме́нше', 'menos', 'Тут ме́нше люде́й.', 'Aqui há menos gente.'),
    word('nizh', 'other', 'ніж', 'do que', 'Ця деше́вша, ніж та.', 'Esta é mais barata do que aquela.', { note: '*Ніж* também é «faca».' }),
  ],
  phrases: [
    phrase('pomiriaty', 'Мо́жна помі́ряти?', 'Posso experimentar?', 'Га́рна ку́ртка! Мо́жна помі́ряти?', 'Que casaco bonito! Posso experimentar?'),
    phrase('inshyi-rozmir', 'У вас є бі́льший ро́змір?', 'Tem um tamanho maior?', 'Ця замала́. У вас є бі́льший ро́змір?', 'Esta é pequena. Tem um tamanho maior?'),
    phrase('ya-prosto-dyvliusia', 'Я про́сто дивлю́ся.', 'Estou só a ver.', 'Вам допомогти́? – Дя́кую, я про́сто дивлю́ся.', '– Posso ajudar? – Obrigado, estou só a ver.'),
    phrase('tobi-pasuie', 'Тобі́ ду́же пасу́є!', 'Fica-te muito bem!', 'Нова́ су́кня? Тобі́ ду́же пасу́є!', 'Vestido novo? Fica-te muito bem!'),
  ],
  saying: saying('sorochka', 'Своя́ соро́чка бли́жча до ті́ла.', 'Primeiro eu, depois os outros.', 'Він ду́має ті́льки про се́бе. Своя́ соро́чка бли́жча до ті́ла.', 'Ele só pensa em si. Cada um puxa a brasa à sua sardinha.', { note: 'À letra: «A camisa própria está mais perto do corpo».' }),
  slang: [
    slang('prykyd', 'friendly', 'при́кид', 'visual, pinta', 'Кла́сний при́кид!', 'Que grande pinta!'),
    slang('shmotky', 'rude', 'шмо́тки', 'trapos, roupa', 'Зно́ву нові́ шмо́тки?', 'Mais trapos novos?'),
  ],
  grammar: {
    title: 'Comparar: maior, melhor, o mais',
    body: [
      'Para comparar, troque a terminação por *-ший* ou *-іший*: *деше́вий – деше́вший*, *нови́й – нові́ший*, *те́плий – теплі́ший*.',
      'Os mais usados decoram-se: *вели́кий – бі́льший*, *мале́нький – ме́нший*, *до́брий – кра́щий*, *пога́ний – гі́рший*.',
      '«Do que» diz-se *ніж* ou *за*. *За* pede acusativo: *Він ви́щий за ме́не.* – *Він ви́щий, ніж я.*',
      'Para o grau máximo, junte *най-*: *найкра́щий, найбі́льший, найнові́ший*.',
      'Os advérbios terminam em *-ше* ou *-че*: *бі́льше, ме́нше, кра́ще, гі́рше, деше́вше, доро́жче*.',
      'Para dizer «de mais», junte *за-*: *вели́кий – завели́кий*, *дороги́й – задороги́й*.',
    ],
    tables: [{ title: 'Os mais usados', rows: [['maior', 'бі́льший'], ['menor', 'ме́нший'], ['melhor', 'кра́щий'], ['pior', 'гі́рший'], ['mais alto', 'ви́щий'], ['mais caro', 'доро́жчий'], ['mais velho', 'ста́рший'], ['mais novo', 'моло́дший']] }],
    gaps: [
      gap(1, 'Ця ку́ртка ___, ніж та.', 'деше́вша', 'Este casaco é mais barato do que aquele.', 'деше́вий'),
      gap(2, 'Мій брат ___ за ме́не.', 'ви́щий', 'O meu irmão é mais alto do que eu.', 'висо́кий'),
      gap(3, 'Сього́дні пого́да ___, ніж учо́ра.', 'кра́ща', 'Hoje o tempo está melhor do que ontem.', 'до́брий'),
      gap(4, 'У вас є ___ ро́змір? Цей замали́й.', 'бі́льший', 'Tem um tamanho maior? Este é pequeno.', 'вели́кий'),
      gap(5, 'Це ___ борщ у мі́сті!', 'найкра́щий', 'É o melhor borche da cidade!', 'до́брий'),
      gap(6, 'Моя́ сестра́ ___ за ме́не: їй де́сять ро́ків.', 'моло́дша', 'A minha irmã é mais nova do que eu: tem dez anos.', 'молоди́й'),
      gap(7, 'Він ви́щий, ___ я.', 'ніж', 'Ele é mais alto do que eu.', 'do que'),
      gap(8, 'М’я́со ___, ніж ри́ба.', 'доро́жче', 'A carne é mais cara do que o peixe.', 'дороги́й'),
      gap(9, 'Говорі́ть ___, будь ла́ска.', 'повільні́ше', 'Fale mais devagar, por favor.', 'пові́льно'),
      gap(10, 'Я ___ чо́рну ку́ртку.', 'ношу́', 'Uso um casaco preto.', 'носи́ти'),
    ],
  },
  conversation: [
    them('До́брий день! Вам допомогти́?', 'Bom dia! Posso ajudar?'),
    write('Diga que procura um casaco.', 'Я шука́ю ку́ртку', 'Так, я шука́ю ку́ртку', 'До́брий день! Я шука́ю ку́ртку', 'Так, шука́ю ку́ртку'),
    them('Ось чо́рна, ду́же те́пла.', 'Aqui está um preto, muito quente.'),
    write('Pergunte se pode experimentar.', 'Мо́жна помі́ряти', 'А мо́жна помі́ряти', 'Мо́жна її́ помі́ряти', 'Мо́жна мі́ряти'),
    them('Так, звича́йно. Ну як?', 'Sim, claro. Então?'),
    pick('Diga que é pequeno e peça um maior.', 'Замала́. У вас є бі́льша?', 'Завели́ка. У вас є ме́нша?', 'Замала́. У вас є ме́нша?'),
    them('Ось бі́льша. Вам ду́же пасу́є!', 'Aqui está um maior. Fica-lhe muito bem!'),
    pick('Pergunte se há outro mais barato.', 'А є деше́вша?', 'А є доро́жча?', 'А є найдоро́жча?'),
    them('Є си́ня, вона́ кошту́є ти́сячу.', 'Há um azul, custa mil.'),
    write('Pergunte se pode pagar com cartão.', 'Мо́жна ка́рткою', 'До́бре, мо́жна ка́рткою', 'А мо́жна ка́рткою', 'Мо́жна заплати́ти ка́рткою', 'Мо́жна плати́ти ка́рткою'),
  ],
}
