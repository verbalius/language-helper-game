import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(25)

export const b25: Block = {
  id: 25,
  level: 5,
  title: 'Histórias e cultura',
  words: [
    word('istoriia', 'noun', 'істо́рія', 'história', 'Розкажи́ мені́ цю істо́рію!', 'Conta-me essa história!'),
    word('kazka', 'noun', 'ка́зка', 'conto, história infantil', 'Бабу́ся чита́є ка́зку.', 'A avó está a ler um conto.'),
    word('kultura', 'noun', 'культу́ра', 'cultura', 'Мені́ ціка́ва украї́нська культу́ра.', 'Interessa-me a cultura ucraniana.'),
    word('tradytsiia', 'noun', 'тради́ція', 'tradição', 'Це на́ша стара́ тради́ція.', 'É uma velha tradição nossa.'),
    word('pysmennyk', 'noun', 'письме́нник', 'escritor', 'Хто твій улю́блений письме́нник?', 'Quem é o teu escritor preferido?', { note: 'Uma mulher é *письме́нниця*.' }),

    word('virsh', 'noun', 'вірш', 'poema', 'Ми вчи́ли цей вірш у шко́лі.', 'Aprendemos este poema na escola.', { note: 'O poeta mais amado é Tarás Chevtchenko.' }),
    word('muzei', 'noun', 'музе́й', 'museu', 'Музе́й сього́дні зачи́нено.', 'O museu hoje está fechado.'),
    word('teatr', 'noun', 'теа́тр', 'teatro', 'Ми ча́сто хо́димо в теа́тр.', 'Vamos muitas vezes ao teatro.'),
    word('kino', 'noun', 'кіно́', 'cinema', 'Ході́мо вве́чері в кіно́!', 'Vamos à noite ao cinema!', { note: 'Nunca muda de forma.' }),
    word('vyshyvanka', 'noun', 'вишива́нка', 'camisa bordada', 'На свята́ всі вдяга́ють вишива́нки.', 'Nas festas todos vestem camisas bordadas.', { note: 'Tem um dia só para ela, na terceira quinta-feira de maio.' }),

    word('dytynstvo', 'noun', 'дити́нство', 'infância', 'Це пі́сня з мого́ дити́нства.', 'É uma canção da minha infância.'),
    word('spohad', 'noun', 'спо́гад', 'recordação', 'Це мій найкра́щий спо́гад.', 'É a minha melhor recordação.'),
    word('rozpovidaty', 'verb', 'розповіда́ти', 'contar', 'Діду́сь лю́бить розповіда́ти істо́рії.', 'O avô gosta de contar histórias.'),
    word('narodytysia', 'verb', 'народи́тися', 'nascer', 'Де ти народи́вся?', 'Onde nasceste?'),
    word('vyrosty', 'verb', 'ви́рости', 'crescer (até ser adulto)', 'Я ви́росла в селі́.', 'Cresci numa aldeia.'),

    word('zakinchytysia', 'verb', 'закі́нчитися', 'acabar', 'Як закі́нчилася ка́зка?', 'Como acabou o conto?'),
    word('kolys', 'adv', 'коли́сь', 'outrora, um dia', 'Коли́сь тут був ліс.', 'Outrora havia aqui uma floresta.'),
    word('raptom', 'adv', 'ра́птом', 'de repente', 'Ра́птом хтось посту́кав.', 'De repente, alguém bateu à porta.'),
    word('nareshti', 'adv', 'наре́шті', 'finalmente', 'Наре́шті ти тут!', 'Finalmente chegaste!'),
    word('vidomyi', 'adj', 'відо́мий', 'conhecido, famoso', 'Це ду́же відо́ма пі́сня.', 'É uma canção muito conhecida.', { alts: ['відо́ма', 'відо́ме'] }),
  ],
  phrases: [
    phrase('zhyv-buv', 'Жив собі́ дід та ба́ба.', 'Era uma vez um velho e uma velha.', 'Слу́хай ка́зку: жив собі́ дід та ба́ба…', 'Ouve o conto: era uma vez um velho e uma velha…', { note: 'É assim que começam os contos ucranianos.' }),
    phrase('rozkazhy', 'Розкажи́ про се́бе.', 'Fala-me de ti.', 'Ми ма́ло знайо́мі. Розкажи́ про се́бе.', 'Conhecemo-nos pouco. Fala-me de ti.'),
    phrase('yak-tse-skazaty', 'Як це сказа́ти украї́нською?', 'Como se diz isto em ucraniano?', 'Ви́бачте, як це сказа́ти украї́нською?', 'Desculpe, como se diz isto em ucraniano?'),
    phrase('ya-vyvchyv', 'Я ви́вчив украї́нську!', 'Aprendi ucraniano!', 'Чу́єте? Я ви́вчив украї́нську!', 'Estão a ouvir? Aprendi ucraniano!', { note: 'Uma mulher diz *Я ви́вчила украї́нську!*' }),
  ],
  saying: saying('viku-zhyvy', 'Вік живи́ – вік учи́сь.', 'Aprender até morrer.', 'Мені́ сімдеся́т, а я вивча́ю мо́ву. Вік живи́ – вік учи́сь!', 'Tenho setenta anos e estou a aprender uma língua. Aprender até morrer!'),
  slang: [
    slang('bomba', 'friendly', 'про́сто бо́мба', 'uma bomba, espetacular', 'Цей конце́рт був про́сто бо́мба!', 'O concerto foi espetacular!'),
    slang('ta-nu', 'friendly', 'Та ну!', 'A sério?! Não acredito!', 'Я ви́вчив украї́нську. – Та ну!', '– Aprendi ucraniano. – Não acredito!'),
  ],
  grammar: {
    title: 'O plural em todos os casos',
    body: [
      'No plural, os três géneros têm quase as mesmas terminações. São só três para decorar.',
      'A quem: *-ам* ou *-ям*. *Ді́тям, дру́зям, жінка́м.* Com quem: *-ами* ou *-ями*. *З дру́зями, з книжка́ми.* Onde: *-ах* ou *-ях*. *У міста́х, на поля́х.*',
      'O genitivo é o mais variado. Os masculinos fazem *-ів*: *бага́то брати́в*. Os femininos e neutros ficam muitas vezes sem nada: *бага́то книжо́к, бага́то міст*.',
      'Decore os mais usados: *люде́й, діте́й, дру́зів, гроше́й, ро́ків*.',
      'Para pessoas, o acusativo é igual ao genitivo: *Я ба́чу люде́й.*',
      'Chegou ao fim da gramática deste curso. O resto aprende-se a ler, a ouvir e a falar.',
    ],
    tables: [
      { title: 'Os amigos', rows: [['quem', 'дру́зі'], ['muitos', 'бага́то дру́зів'], ['ajudo', 'допомага́ю дру́зям'], ['vejo', 'ба́чу дру́зів'], ['com', 'з дру́зями'], ['em', 'у дру́зях']] },
      { title: 'As cidades', rows: [['o quê', 'міста́'], ['muitas', 'бага́то міст'], ['a que', 'міста́м'], ['com', 'з міста́ми'], ['em', 'у міста́х']] },
    ],
    gaps: [
      gap(1, 'У ме́не бага́то ___.', 'дру́зів', 'Tenho muitos amigos.', 'друг'),
      gap(2, 'Він живе́ з ___.', 'дру́зями', 'Ele vive com amigos.', 'друг'),
      gap(3, 'Ба́ба чита́є ка́зку ___.', 'ді́тям', 'A avó lê um conto às crianças.', 'ді́ти'),
      gap(4, 'Скі́льки тут ___!', 'люде́й', 'Tanta gente!', 'лю́ди'),
      gap(5, 'У вели́ких ___ бага́то музе́їв.', 'міста́х', 'Nas grandes cidades há muitos museus.', 'мі́сто'),
      gap(6, 'Мені́ три́дцять п’ять ___.', 'ро́ків', 'Tenho trinta e cinco anos.', 'рік'),
      gap(7, 'У не́ї п’ять ___.', 'книжо́к', 'Ela tem cinco livros.', 'кни́жка'),
      gap(8, 'У ме́не нема́є ___.', 'гроше́й', 'Não tenho dinheiro.', 'гро́ші'),
      gap(9, 'Марі́я ___ в Лісабо́ні.', 'народи́лася', 'A Maria nasceu em Lisboa.', 'народи́тися'),
      gap(10, 'Діду́сь ___ ціка́ві істо́рії щове́чора.', 'розповіда́є', 'O avô conta histórias interessantes todas as noites.', 'розповіда́ти'),
    ],
  },
  conversation: [
    them('Ти ду́же до́бре гово́риш! Розкажи́ про се́бе.', 'Falas muito bem! Fala-me de ti.'),
    pick('Diga que nasceu em Portugal e que cresceu junto ao mar.', 'Я народи́вся в Португа́лії і ви́ріс бі́ля мо́ря.', 'Я народи́вся в мо́рі і ви́ріс у Португа́лії.', 'Я народи́вся вчо́ра і ви́ріс бі́ля мо́ря.'),
    them('А чому́ ти вивча́єш украї́нську?', 'E porque estás a aprender ucraniano?'),
    pick('Diga que tem muitos amigos da Ucrânia.', 'Бо в ме́не бага́то дру́зів з Украї́ни.', 'Бо в ме́не бага́то дру́зям з Украї́ни.', 'Бо в ме́не нема́є дру́зів з Украї́ни.'),
    them('Як кла́сно! Що тобі́ найбі́льше подо́бається?', 'Que fixe! De que gostas mais?'),
    write('Diga que gosta das canções ucranianas.', 'Мені́ подо́баються украї́нські пісні́', 'Украї́нські пісні́', 'Найбі́льше мені́ подо́баються украї́нські пісні́', 'Мені́ найбі́льше подо́баються украї́нські пісні́', 'Пісні́', 'Я люблю́ украї́нські пісні́'),
    them('Тоді́ ході́мо на конце́рт у субо́ту!', 'Então vamos a um concerto no sábado!'),
    write('Aceite com entusiasmo.', 'Дава́й', 'Клас! Дава́й', 'Дава́й! Домо́вилися', 'Домо́вилися', 'Звича́йно', 'З ра́дістю', 'Клас', 'Ході́мо'),
    them('Домо́вилися! Вік живи́ – вік учи́сь!', 'Combinado! Aprender até morrer!'),
    write('Agradeça e despeça-se até sábado.', 'Дя́кую, до субо́ти', 'Дя́кую! До субо́ти', 'До субо́ти', 'Дя́кую, до зу́стрічі'),
  ],
}
