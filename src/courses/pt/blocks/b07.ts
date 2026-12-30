import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(7)

export const b07: Block = {
  id: 7,
  level: 2,
  title: 'Подорожі й транспорт',
  words: [
    word('comboio', 'noun', 'o comboio', 'поїзд', 'O comboio chegou a horas.', 'Поїзд прибув вчасно.'),
    word('bilhete', 'noun', 'o bilhete', 'квиток', 'Comprei dois bilhetes.', 'Я купив два квитки.'),
    word('apanhar', 'verb', 'apanhar', 'сідати (на транспорт); ловити', 'Apanhámos o comboio das sete.', 'Ми сіли на поїзд о сьомій.'),
    word('longe', 'adv', 'longe', 'далеко', 'A estação fica longe daqui.', 'Вокзал далеко звідси.'),
    word('rapido', 'adj', 'rápido', 'швидкий', 'Este comboio é mais rápido.', 'Цей поїзд швидший.', { alts: ['rápida'] }),

    word('viagem', 'noun', 'a viagem', 'подорож, поїздка', 'A viagem foi cansativa.', 'Поїздка була втомливою.'),
    word('mala', 'noun', 'a mala', 'валіза; сумка', 'A minha mala não chegou!', 'Моя валіза не прибула!'),
    word('voltar', 'verb', 'voltar', 'повертатися', 'Quando é que voltaste?', 'Коли ти повернувся?', { note: '*Voltar a* + інфінітив – «зробити ще раз»: *voltei a ligar*.' }),
    word('pesado', 'adj', 'pesado', 'важкий (про вагу)', 'Esta mala é muito pesada.', 'Ця валіза дуже важка.', { alts: ['pesada'] }),
    word('la', 'adv', 'lá', 'там; туди', 'Estive lá no verão.', 'Я був там улітку.', { alts: ['ali'] }),

    word('autocarro', 'noun', 'o autocarro', 'автобус', 'O autocarro está atrasado.', 'Автобус запізнюється.'),
    word('paragem', 'noun', 'a paragem', 'зупинка', 'Saio na próxima paragem.', 'Я виходжу на наступній зупинці.'),
    word('perder', 'verb', 'perder', 'губити; запізнитися (на транспорт)', 'Perdi o autocarro!', 'Я запізнився на автобус!'),
    word('direto', 'adj', 'direto', 'прямий, без пересадок', 'Há um comboio direto?', 'Є прямий поїзд?', { alts: ['direta'] }),
    word('depressa', 'adv', 'depressa', 'швидко, поспіхом', 'Anda depressa, já é tarde!', 'Швидше, вже пізно!', { alts: ['rápido'] }),

    word('aviao', 'noun', 'o avião', 'літак', 'O avião parte às seis.', 'Літак відлітає о шостій.'),
    word('viajar', 'verb', 'viajar', 'подорожувати', 'Gosto de viajar sozinho.', 'Я люблю подорожувати сам.'),
    word('alugar', 'verb', 'alugar', 'орендувати', 'Aluguei um carro por três dias.', 'Я орендував машину на три дні.'),
    word('conduzir', 'verb', 'conduzir', 'водити (авто)', 'Tu conduzes muito depressa.', 'Ти їздиш дуже швидко.'),
    word('portagem', 'noun', 'a portagem', 'плата за проїзд автострадою', 'A portagem ficou cara.', 'Проїзд автострадою вийшов дорого.'),
  ],
  phrases: [
    phrase('boa-viagem', 'Boa viagem!', 'Щасливої дороги!', 'Já tens o bilhete? Então boa viagem!', 'Квиток уже маєш? Тоді щасливої дороги!'),
    phrase('ida', 'Ida e volta, se faz favor.', 'Туди й назад, будь ласка.', 'Um bilhete para o Porto. Ida e volta, se faz favor.', 'Один квиток до Порту. Туди й назад, будь ласка.', { alts: ['Ida e volta, por favor'] }),
    phrase('que-horas', 'A que horas parte?', 'О котрій відправлення?', 'O próximo comboio, a que horas parte?', 'Наступний поїзд – о котрій відправлення?', { alts: ['A que horas é que parte'] }),
    phrase('lugar', 'Este lugar está ocupado?', 'Це місце зайняте?', 'Desculpe, este lugar está ocupado?', 'Перепрошую, це місце зайняте?'),
  ],
  saying: saying('roma', 'Quem tem boca vai a Roma.', 'Язик до Києва доведе.', 'Não sabes o caminho? Pergunta! Quem tem boca vai a Roma.', 'Не знаєш дороги? Запитай! Язик до Києва доведе.', { note: 'Дослівно: «Хто має рот, той дійде до Рима».' }),
  slang: [
    slang('carripana', 'friendly', 'a carripana', 'стара тачка, драндулет', 'A minha carripana parou na autoestrada.', 'Мій драндулет став на автостраді.'),
    slang('meter-agua', 'friendly', 'meter água', 'схибити, лажанути', 'Meti água: comprei o bilhete para ontem.', 'Я лажанув: купив квиток на вчора.', { note: 'Дослівно «набирати води», як дірявий човен.' }),
  ],
  grammar: {
    title: 'Минулий завершений: ser, ir, estar, ter',
    tense: 'preterite',
    verbs: ['ser', 'ir', 'estar', 'ter'],
    body: [
      'У *ser* та *ir* минулий час однаковий: *fui* – і «я був», і «я пішов». Зміст підкаже контекст.',
      '*Fui ao Porto* – «Я їздив до Порту». *A viagem foi boa* – «Поїздка була доброю».',
      '*Estive* – «я побував, провів час»: *Estive em Lisboa dois dias.*',
      '*Tive* – «у мене був/була/було»: *Tive um problema.* А *tive de* – «довелося»: *Tive de apanhar um táxi.*',
      'Не сплутайте *esteve* (він був) та *estive* (я був), *teve* (він мав) та *tive* (я мав).',
    ],
    gaps: [
      gap(1, 'Eu ___ ao Porto de comboio.', 'fui', 'Я їздив до Порту поїздом.', 'ir'),
      gap(2, 'A viagem ___ muito longa.', 'foi', 'Поїздка була дуже довгою.', 'ser'),
      gap(3, 'Tu já ___ em Lisboa?', 'estiveste', 'Ти вже бував у Лісабоні?', 'estar'),
      gap(4, 'Nós ___ de esperar uma hora.', 'tivemos', 'Нам довелося чекати годину.', 'ter'),
      gap(5, 'Eles ___ de avião.', 'foram', 'Вони полетіли літаком.', 'ir'),
      gap(6, 'Eu ___ um problema com a mala.', 'tive', 'У мене була проблема з валізою.', 'ter'),
      gap(7, 'Ontem o Rui ___ em casa todo o dia.', 'esteve', 'Учора Руй увесь день був удома.', 'estar', ['ficou']),
      gap(8, 'Tu ___ à estação?', 'foste', 'Ти ходив на вокзал?', 'ir'),
      gap(9, 'Nós ___ lá no verão.', 'estivemos', 'Ми були там улітку.', 'estar', ['fomos']),
      gap(10, 'A Ana ___ de apanhar um táxi.', 'teve', 'Ані довелося взяти таксі.', 'ter'),
      gap(11, 'Nós ___ os últimos a chegar.', 'fomos', 'Ми прибули останніми.', 'ser'),
      gap(12, 'Vocês ___ sorte!', 'tiveram', 'Вам пощастило!', 'ter'),
    ],
  },
  conversation: [
    them('Boa tarde! Para onde deseja ir?', 'Добрий день! Куди бажаєте їхати?'),
    write('Попросіть квиток до Порту.', 'Um bilhete para o Porto, se faz favor', 'Um bilhete para o Porto', 'Um bilhete para o Porto, por favor', 'Queria um bilhete para o Porto', 'Queria um bilhete para o Porto, se faz favor', 'Queria um bilhete para o Porto, por favor', 'Para o Porto, se faz favor', 'Para o Porto'),
    them('Só ida?', 'Лише туди?'),
    pick('Скажіть, що туди й назад, і спитайте про прямий поїзд.', 'Ida e volta. Há um comboio direto?', 'Ida e volta. Há um comboio pesado?', 'Ida e volta. Fui um comboio direto?'),
    them('Há, mas acabou de sair. O senhor teve azar.', 'Є, але щойно поїхав. Вам не пощастило.'),
    pick('Поясніть, що спізнилися на автобус і довелося йти пішки.', 'Perdi o autocarro e tive de vir a pé.', 'Perdeu o autocarro e teve de vir a pé.', 'Perdi o autocarro e estive de vir a pé.'),
    them('O próximo não é direto, mas é rápido.', 'Наступний не прямий, але швидкий.'),
    write('Спитайте, о котрій він відправляється.', 'A que horas parte?', 'A que horas é que parte?', 'E a que horas parte?', 'A que horas sai?', 'A que horas é?', 'A que horas é que sai?', 'A que horas parte o comboio?'),
    them('Às quatro e dez. Já esteve no Porto?', 'О четвертій десять. Ви вже бували в Порту?'),
    pick('Скажіть, що були там улітку.', 'Já, estive lá no verão.', 'Já, esteve lá no verão.', 'Já, tive lá no verão.'),
  ],
}
