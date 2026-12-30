import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(15)

export const b15: Block = {
  id: 15,
  level: 3,
  title: 'Festas',
  words: [
    word('sviato', 'noun', 'свя́то', 'festa, feriado', 'За́втра вели́ке свя́то.', 'Amanhã é um grande feriado.'),
    word('den-narodzhennia', 'noun', 'день наро́дження', 'aniversário', 'Коли́ в те́бе день наро́дження?', 'Quando fazes anos?'),
    word('podarunok', 'noun', 'подару́нок', 'prenda', 'Це подару́нок для те́бе.', 'Isto é uma prenda para ti.'),
    word('hist', 'noun', 'гість', 'convidado', 'Го́сті вже тут!', 'Os convidados já chegaram!', { note: 'O plural é *го́сті*. «Ir de visita» é *іти́ в го́сті*.' }),
    word('kvitka', 'noun', 'кві́тка', 'flor', 'Це кві́ти для ма́ми.', 'Estas flores são para a mãe.', { note: 'O plural é *кві́ти*. Ofereça sempre um número ímpar: os pares são para funerais.' }),

    word('tort', 'noun', 'торт', 'bolo de festa', 'Хто хо́че торт?', 'Quem quer bolo?'),
    word('vyno', 'noun', 'вино́', 'vinho', 'Це португа́льське вино́.', 'Este vinho é português.'),
    word('rizdvo', 'noun', 'Різдво́', 'Natal', 'На Різдво́ ми всі вдо́ма.', 'No Natal estamos todos em casa.', { note: 'Celebra-se a 25 de dezembro, com doze pratos sem carne na véspera.' }),
    word('velykden', 'noun', 'Вели́кдень', 'Páscoa', 'На Вели́кдень печу́ть па́ску.', 'Na Páscoa faz-se um pão doce.', { note: 'O pão doce chama-se *па́ска* e os ovos pintados *писанки́*.' }),
    word('shchastia', 'noun', 'ща́стя', 'felicidade', 'Бажа́ю тобі́ ща́стя!', 'Desejo-te felicidades!'),

    word('sviatkuvaty', 'verb', 'святкува́ти', 'festejar', 'Ми святку́ємо вдо́ма.', 'Festejamos em casa.'),
    word('daruvaty', 'verb', 'дарува́ти', 'oferecer', 'Що ти дару́єш ма́мі?', 'O que ofereces à tua mãe?'),
    word('podaruvaty', 'verb', 'подарува́ти', 'oferecer (uma vez)', 'Він подарува́в мені́ кни́жку.', 'Ele ofereceu-me um livro.'),
    word('zaproshuvaty', 'verb', 'запро́шувати', 'convidar', 'Я запро́шую вас на вече́рю.', 'Convido-o para jantar.'),
    word('spivaty', 'verb', 'співа́ти', 'cantar', 'На свята́ ми за́вжди співа́ємо.', 'Nas festas cantamos sempre.'),

    word('tantsiuvaty', 'verb', 'танцюва́ти', 'dançar', 'Ти танцю́єш?', 'Danças?'),
    word('zrobyty', 'verb', 'зроби́ти', 'fazer (e acabar)', 'Я зроби́в торт!', 'Fiz um bolo!'),
    word('kupyty', 'verb', 'купи́ти', 'comprar (uma vez)', 'Ти купи́в вино́?', 'Compraste o vinho?'),
    word('pryity', 'verb', 'прийти́', 'chegar, vir a pé', 'Усі́ вже прийшли́.', 'Já chegaram todos.'),
    word('razom', 'adv', 'ра́зом', 'juntos', 'Ході́мо ра́зом!', 'Vamos juntos!'),
  ],
  phrases: [
    phrase('z-dnem', 'З днем наро́дження!', 'Parabéns!', 'З днем наро́дження! Це тобі́.', 'Parabéns! Isto é para ti.'),
    phrase('zi-sviatom', 'Зі свя́том!', 'Boas festas!', 'Зі свя́том вас!', 'Boas festas para si!', { note: 'Serve para qualquer festa ou feriado.' }),
    phrase('khrystos', 'Христо́с народи́вся!', 'Feliz Natal!', 'Христо́с народи́вся! – Сла́вімо Його́!', '– Cristo nasceu! – Louvemo-lo!', { note: 'Saudação de Natal. Responde-se *Сла́вімо Його́!*' }),
    phrase('bazhaiu', 'Бажа́ю здоро́в’я та ща́стя!', 'Desejo-te saúde e felicidades!', 'З днем наро́дження! Бажа́ю здоро́в’я та ща́стя!', 'Parabéns! Desejo-te saúde e felicidades!'),
  ],
  saying: saying('chym-bahati', 'Чим бага́ті, тим і ра́ді.', 'É pouco, mas é de coração.', 'Сіда́йте до сто́лу! Чим бага́ті, тим і ра́ді.', 'Sentem-se à mesa! É pouco, mas é de coração.', { note: 'À letra: «Com o que temos, com isso nos alegramos». Diz-se ao servir os convidados.' }),
  slang: [
    slang('tusa', 'friendly', 'ту́са', 'festa, borga', 'Кла́сна була́ ту́са!', 'Que grande borga!'),
    slang('bukhaty', 'rude', 'буха́ти', 'emborrachar-se, beber', 'Він уже́ не буха́є.', 'Ele já não bebe.', { note: 'Só para álcool e pouco elegante.' }),
  ],
  grammar: {
    title: 'Os pares de verbos: роби́ти e зроби́ти',
    body: [
      'Quase todos os verbos ucranianos vêm aos pares. Um descreve a ação a decorrer ou repetida: *роби́ти*. O outro, a ação feita uma vez, com resultado: *зроби́ти*.',
      '*Я роби́в торт.* – «Estava a fazer um bolo.» *Я зроби́в торт.* – «Fiz um bolo (e está pronto).»',
      'Muitas vezes o par forma-se com uma letra ou sílaba à frente: *писа́ти – написа́ти*, *чита́ти – прочита́ти*, *дарува́ти – подарува́ти*.',
      'Outras vezes muda o interior: *купува́ти – купи́ти*, *допомага́ти – допомогти́*, *почина́ти – поча́ти*.',
      'Palavras como *за́вжди, ча́сто, щодня́* pedem o primeiro verbo; *вже, наре́шті, ра́птом* pedem quase sempre o segundo.',
      'O segundo verbo não tem presente: uma ação acabada não pode estar a decorrer.',
    ],
    tense: 'past',
    verbs: ['зроби́ти', 'прийти́'],
    gaps: [
      gap(1, 'Я вже ___ вече́рю. Сіда́йте! (Оле́г)', 'приготува́в', 'Já fiz o jantar. Sentem-se! (Oleh)', 'готува́ти / приготува́ти'),
      gap(2, 'Вона́ за́вжди ___ кві́ти на ри́нку.', 'купу́є', 'Ela compra sempre flores no mercado.', 'купува́ти / купи́ти'),
      gap(3, 'Марі́я вчо́ра наре́шті ___ су́кню.', 'купи́ла', 'A Maria comprou finalmente ontem um vestido.', 'купува́ти / купи́ти'),
      gap(4, 'Брат ___ мені́ кни́жку на Різдво́.', 'подарува́в', 'O meu irmão ofereceu-me um livro no Natal.', 'дарува́ти / подарува́ти'),
      gap(5, 'Ми ча́сто ___ ра́зом.', 'співа́ємо', 'Cantamos muitas vezes juntos.', 'співа́ти / заспіва́ти'),
      gap(6, 'Го́сті вже ___.', 'прийшли́', 'Os convidados já chegaram.', 'прихо́дити / прийти́'),
      gap(7, 'Я до́вго ___ цю кни́жку, але́ не прочита́в.', 'чита́в', 'Li este livro durante muito tempo, mas não o acabei.', 'чита́ти / прочита́ти'),
      gap(8, 'А́на вже ___ лист.', 'написа́ла', 'A Ana já escreveu a carta.', 'писа́ти / написа́ти'),
      gap(9, 'Вони́ ___ щоро́ку.', 'святку́ють', 'Eles festejam todos os anos.', 'святкува́ти / відсвяткува́ти'),
      gap(10, 'Торт гото́вий! Хто його́ ___, Оле́г?', 'зроби́в', 'O bolo está pronto! Quem o fez, foi o Oleh?', 'роби́ти / зроби́ти'),
    ],
  },
  conversation: [
    them('Приві́т! Захо́дь, усі́ вже тут!', 'Olá! Entra, já cá estão todos!'),
    write('Dê os parabéns.', 'З днем наро́дження', 'Приві́т! З днем наро́дження', 'Приві́т, з днем наро́дження', 'Віта́ю', 'Віта́ю з днем наро́дження'),
    them('Дя́кую! Ой, а що це?', 'Obrigada! Ai, o que é isto?'),
    pick('Diga que é uma prenda para ela.', 'Це подару́нок для те́бе.', 'Це подару́нок для ме́не.', 'Це подару́нок від те́бе.'),
    them('Дя́кую, яка́ краса́! Сіда́й до сто́лу.', 'Obrigada, que beleza! Senta-te à mesa.'),
    pick('Pergunte quem fez o bolo.', 'А хто зроби́в торт?', 'А хто роби́ти торт?', 'А хто зро́бить торт?'),
    them('Я зроби́ла! Хо́чеш?', 'Fui eu! Queres?'),
    write('Aceite, por favor.', 'Так, будь ла́ска', 'Хо́чу', 'Так, хо́чу', 'Так', 'Звича́йно'),
    them('Ось. А по́тім бу́демо танцюва́ти!', 'Aqui está. E depois vamos dançar!'),
    write('Deseje-lhe saúde e felicidades.', 'Бажа́ю здоро́в’я та ща́стя', 'Бажа́ю тобі́ здоро́в’я та ща́стя', 'Бажа́ю ща́стя та здоро́в’я', 'Бажа́ю здоро́в’я і ща́стя'),
  ],
}
