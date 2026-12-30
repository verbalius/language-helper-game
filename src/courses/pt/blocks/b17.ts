import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(17)

export const b17: Block = {
  id: 17,
  level: 4,
  title: 'Свята й традиції',
  words: [
    word('festa', 'noun', 'a festa', 'свято; вечірка', 'A festa começa às dez.', 'Свято починається о десятій.'),
    word('cantar', 'verb', 'cantar', 'співати', 'Toda a gente cantava.', 'Усі співали.'),
    word('animado', 'adj', 'animado', 'жвавий, веселий', 'A rua está muito animada.', 'На вулиці дуже жваво.', { alts: ['animada'] }),
    word('feira', 'noun', 'a feira', 'ярмарок, базар', 'À quarta há feira.', 'По середах ярмарок.'),
    word('ate', 'other', 'até', 'до; навіть', 'Dançámos até às quatro.', 'Ми танцювали до четвертої.'),

    word('fogo', 'noun', 'o fogo de artifício', 'феєрверк', 'O fogo de artifício é à meia-noite.', 'Феєрверк опівночі.'),
    word('romaria', 'noun', 'a romaria', 'народне свято на честь святого', 'Vamos à romaria no domingo.', 'У неділю ми йдемо на народне свято.', { note: 'Поєднує месу, ходу, музику, їжу й танці.' }),
    word('celebrar', 'verb', 'celebrar', 'святкувати', 'Celebramos o Natal em família.', 'Ми святкуємо Різдво з родиною.', { alts: ['festejar'] }),
    word('tradicional', 'adj', 'tradicional', 'традиційний', 'É uma receita tradicional.', 'Це традиційний рецепт.'),
    word('durante', 'other', 'durante', 'протягом, під час', 'Choveu durante a procissão.', 'Під час ходи йшов дощ.'),

    word('santo', 'noun', 'o santo', 'святий', 'Cada terra tem o seu santo.', 'Кожна місцина має свого святого.'),
    word('traje', 'noun', 'o traje', 'народний костюм, стрій', 'A noiva levava um traje antigo.', 'Наречена була в старовинному строї.'),
    word('desfilar', 'verb', 'desfilar', 'йти ходою', 'As mulheres desfilam com ouro ao peito.', 'Жінки йдуть ходою із золотом на грудях.'),
    word('enfeitar', 'verb', 'enfeitar', 'прикрашати', 'Enfeitámos a rua com flores.', 'Ми прикрасили вулицю квітами.'),
    word('colorido', 'adj', 'colorido', 'барвистий', 'Os lenços são muito coloridos.', 'Хустки дуже барвисті.', { alts: ['colorida'] }),

    word('concertina', 'noun', 'a concertina', 'концертина (мала гармошка)', 'O meu avô tocava concertina.', 'Мій дідусь грав на концертині.'),
    word('tocar', 'verb', 'tocar', 'грати (на інструменті); торкатися', 'Tocas algum instrumento?', 'Ти граєш на якомусь інструменті?'),
    word('durar', 'verb', 'durar', 'тривати', 'A festa dura três dias.', 'Свято триває три дні.'),
    word('tipico', 'adj', 'típico', 'типовий, характерний', 'Provei um doce típico.', 'Я скуштував місцевих солодощів.', { alts: ['típica'] }),
    word('volta', 'other', 'à volta de', 'навколо', 'Dançámos à volta da fogueira.', 'Ми танцювали навколо вогнища.'),
  ],
  phrases: [
    phrase('boas-festas', 'Boas festas!', 'Зі святами! (на Різдво й Новий рік)', 'Boas festas para toda a família!', 'Зі святами всю родину!'),
    phrase('pezinho', 'Vamos dar um pezinho de dança?', 'Ходімо потанцюємо?', 'Esta música é ótima! Vamos dar um pezinho de dança?', 'Чудова музика! Ходімо потанцюємо?'),
    phrase('tantas', 'Ficámos até às tantas.', 'Ми засиділися до пізньої ночі.', 'A festa estava boa, ficámos até às tantas.', 'Свято було гарне, ми засиділися до пізньої ночі.'),
    phrase('natal', 'Feliz Natal!', 'Веселого Різдва!', 'Feliz Natal e bom ano novo!', 'Веселого Різдва і щасливого нового року!'),
  ],
  saying: saying('dias', 'Um dia não são dias.', 'Один раз можна.', 'Come mais uma fatia de bolo! Um dia não são dias.', 'З’їж іще шматок торта! Один раз можна.', { note: 'Дослівно: «Один день – це ще не дні». Так виправдовують невеликі надмірності.' }),
  slang: [
    slang('copos', 'friendly', 'estar com os copos', 'бути напідпитку', 'O tio já está com os copos.', 'Дядько вже напідпитку.'),
    slang('borga', 'friendly', 'a borga', 'гулянка', 'Ontem fomos para a borga.', 'Учора ми пішли на гулянку.', { alts: ['a farra'] }),
  ],
  grammar: {
    title: 'Por чи para',
    verbs: [],
    body: [
      '*Para* – мета, адресат, напрямок, термін: *para ti* – «для тебе», *para o Porto* – «до Порту», *para amanhã* – «на завтра», *para dançar* – «щоб танцювати».',
      '*Por* – причина, шлях, обмін, тривалість: *por amor* – «через любов», *pela rua* – «вулицею», *por dez euros* – «за десять євро».',
      '*Por* зливається з артиклем: *por + o = pelo, por + a = pela, por + os = pelos, por + as = pelas*.',
      'Дякують за допомогою *por*: *Obrigado pelo convite. Obrigada pela ajuda.*',
      'Різниця *ir a* та *ir para*: *Vou ao Porto* – ненадовго, *Vou para o Porto* – надовго або жити.',
    ],
    gaps: [
      gap(1, 'Esta prenda é ___ ti.', 'para', 'Цей подарунок для тебе.', 'por / para'),
      gap(2, 'Obrigado ___ convite!', 'pelo', 'Дякую за запрошення!', 'por / para + артикль'),
      gap(3, 'A procissão passa ___ nossa rua.', 'pela', 'Хода йде нашою вулицею.', 'por / para + артикль'),
      gap(4, 'Comprei o lenço ___ dez euros.', 'por', 'Я купив хустку за десять євро.', 'por / para'),
      gap(5, 'Preciso do traje ___ sábado.', 'para', 'Мені потрібен стрій на суботу.', 'por / para'),
      gap(6, 'Fomos à feira ___ comprar doces.', 'para', 'Ми пішли на ярмарок, щоб купити солодощів.', 'por / para'),
      gap(7, 'Fez isso ___ amor.', 'por', 'Він зробив це з любові.', 'por / para'),
      gap(8, 'Obrigada ___ flores!', 'pelas', 'Дякую за квіти!', 'por / para + артикль'),
      gap(9, 'O autocarro ___ o Porto parte às oito.', 'para', 'Автобус до Порту відправляється о восьмій.', 'por / para'),
      gap(10, 'Passeámos ___ jardins.', 'pelos', 'Ми гуляли садами.', 'por / para + артикль'),
      gap(11, 'Vou a casa duas vezes ___ ano.', 'por', 'Я їжджу додому двічі на рік.', 'por / para'),
      gap(12, 'Este vinho é bom ___ peixe.', 'para', 'Це вино добре до риби.', 'por / para'),
    ],
  },
  conversation: [
    them('Já viste? A rua está toda enfeitada para a festa!', 'Бачив? Усю вулицю прикрасили до свята!'),
    write('Спитайте, скільки днів триває свято.', 'Quantos dias dura a festa?', 'Quantos dias dura?', 'E quantos dias dura?', 'A festa dura quantos dias?', 'Quantos dias é que dura a festa?', 'E quantos dias dura a festa?', 'Quantos dias é que dura?'),
    them('Três! Hoje há procissão e à noite fogo de artifício.', 'Три! Сьогодні хода, а вночі феєрверк.'),
    pick('Спитайте, чи хода йде цією вулицею.', 'A procissão passa por esta rua?', 'A procissão passa para esta rua?', 'A procissão toca por esta rua?'),
    them('Passa! E as mulheres desfilam com os trajes tradicionais.', 'Так! І жінки йдуть у традиційних строях.'),
    pick('Скажіть, що вони дуже барвисті.', 'São lindos e muito coloridos!', 'São lindos e muito salgados!', 'Estão durante e muito coloridos!'),
    them('Olha, queres provar um doce típico?', 'Слухай, хочеш скуштувати місцевих солодощів?'),
    write('Погодьтеся: «Один раз можна!» (приказка)', 'Um dia não são dias', 'Quero! Um dia não são dias', 'Quero, um dia não são dias', 'Sim, um dia não são dias', 'Claro, um dia não são dias'),
    them('Assim é que é! Ouves a concertina?', 'Оце правильно! Чуєш концертину?'),
    pick('Запросіть потанцювати.', 'Vamos dar um pezinho de dança!', 'Vamos dar uma dor de dança!', 'Fomos dar um pezinho de dança amanhã!'),
  ],
}
