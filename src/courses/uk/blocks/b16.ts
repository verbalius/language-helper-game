import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(16)

export const b16: Block = {
  id: 16,
  level: 4,
  title: 'Planos',
  words: [
    word('zavtra', 'adv', 'за́втра', 'amanhã', 'За́втра я бу́ду вдо́ма.', 'Amanhã estarei em casa.'),
    word('skoro', 'adv', 'ско́ро', 'em breve', 'Ско́ро лі́то!', 'O verão está quase a chegar!'),
    word('pislia', 'other', 'пі́сля', 'depois de', 'Пі́сля робо́ти я йду в спортза́л.', 'Depois do trabalho vou ao ginásio.', { note: 'Pede genitivo.' }),
    word('pered', 'other', 'пе́ред', 'antes de, em frente de', 'Поми́й ру́ки пе́ред обі́дом.', 'Lava as mãos antes do almoço.', { note: 'Pede instrumental.' }),
    word('cherez', 'other', 'че́рез', 'daqui a, por causa de', 'Я прийду́ че́рез годи́ну.', 'Venho daqui a uma hora.'),

    word('plan', 'noun', 'план', 'plano', 'Які́ в те́бе пла́ни на за́втра?', 'Quais são os teus planos para amanhã?'),
    word('mriia', 'noun', 'мрі́я', 'sonho', 'Це моя́ мрі́я!', 'É o meu sonho!', { note: 'É o que se deseja. O sonho de quem dorme é *сон*.' }),
    word('vidpustka', 'noun', 'відпу́стка', 'férias (do trabalho)', 'У ме́не відпу́стка в се́рпні.', 'Tenho férias em agosto.', { note: 'As férias escolares são *кані́кули*.' }),
    word('lito', 'noun', 'лі́то', 'verão', 'Лі́то було́ гаря́че.', 'O verão foi quente.'),
    word('zyma', 'noun', 'зима́', 'inverno', 'Зима́ в Украї́ні холо́дна.', 'O inverno na Ucrânia é frio.'),

    word('vesna', 'noun', 'весна́', 'primavera', 'Навесні́ тут ду́же га́рно.', 'Na primavera isto é muito bonito.'),
    word('osin', 'noun', 'о́сінь', 'outono', 'О́сінь – моя́ улю́блена пора́ ро́ку.', 'O outono é a minha estação preferida.', { note: 'É feminino. «No outono» é *восени́*.' }),
    word('planuvaty', 'verb', 'планува́ти', 'planear', 'Що ви плану́єте роби́ти?', 'O que planeiam fazer?'),
    word('zustritysia', 'verb', 'зустрі́тися', 'encontrar-se', 'Де ми зустрі́немося?', 'Onde nos encontramos?'),
    word('pity', 'verb', 'піти́', 'ir, ir-se embora (a pé)', 'Я піду́ з тобо́ю.', 'Vou contigo.'),

    word('poikhaty', 'verb', 'пої́хати', 'ir, partir (de transporte)', 'Улі́тку ми пої́демо в Карпа́ти.', 'No verão vamos aos Cárpatos.'),
    word('skazaty', 'verb', 'сказа́ти', 'dizer', 'Я скажу́ тобі́ за́втра.', 'Digo-te amanhã.'),
    word('vstyhnuty', 'verb', 'всти́гнути', 'ter tempo, chegar a tempo', 'Ми не всти́гнемо!', 'Não vamos chegar a tempo!'),
    word('mabut', 'adv', 'ма́буть', 'provavelmente', 'Ма́буть, бу́де дощ.', 'Provavelmente vai chover.'),
    word('tochno', 'adv', 'то́чно', 'de certeza', 'Я то́чно прийду́.', 'Vou de certeza.'),
  ],
  phrases: [
    phrase('do-zavtra', 'До за́втра!', 'Até amanhã!', 'Мені́ час іти́. До за́втра!', 'Tenho de ir. Até amanhã!'),
    phrase('domovylysia', 'Домо́вилися!', 'Combinado!', 'О шо́стій бі́ля кафе́? – Домо́вилися!', '– Às seis ao pé do café? – Combinado!'),
    phrase('ty-vilnyi', 'Ти за́втра ві́льний?', 'Estás livre amanhã?', 'Ти за́втра ві́льний? Ході́мо в кіно́!', 'Estás livre amanhã? Vamos ao cinema!', { note: 'A uma mulher: *Ти за́втра ві́льна?*' }),
    phrase('na-zhal', 'На жаль, я не мо́жу.', 'Infelizmente não posso.', 'Дя́кую, але́, на жаль, я не мо́жу.', 'Obrigado, mas infelizmente não posso.'),
  ],
  saying: saying('ne-kazhy', 'Не кажи́ «гоп», по́ки не переско́чиш.', 'Não cantes vitória antes do tempo.', 'Ми ще не ви́грали. Не кажи́ «гоп», по́ки не переско́чиш.', 'Ainda não ganhámos. Não cantes vitória antes do tempo.', { note: 'À letra: «Não digas “upa” enquanto não saltares».' }),
  slang: [
    slang('zabytysia', 'friendly', 'заби́тися', 'combinar, marcar', 'Заби́лися: за́втра о сьо́мій!', 'Está marcado: amanhã às sete!'),
    slang('zlytysia', 'rude', 'зли́тися', 'dar uma tampa, cortar-se', 'Він зно́ву зли́вся.', 'Ele cortou-se outra vez.', { note: 'Diz-se de quem combina e não aparece.' }),
  ],
  grammar: {
    title: 'O futuro',
    body: [
      'Há dois futuros, um para cada verbo do par.',
      'Para uma ação que vai durar ou repetir-se, use *бу́ду* e o infinitivo: *Я бу́ду чита́ти.* – «Vou estar a ler.» Também existe a forma curta *чита́тиму*, com o mesmo sentido.',
      'Para uma ação única e acabada, o verbo do segundo tipo basta: *Я прочита́ю.* – «Vou ler (até ao fim).» Tem terminações de presente, mas fala do futuro.',
      '*Бу́ти: бу́ду, бу́деш, бу́де, бу́демо, бу́дете, бу́дуть.*',
      'Nunca junte *бу́ду* a um verbo do segundo tipo.',
      '*Сказа́ти: скажу́, ска́жеш. Піти́: піду́, пі́деш. Пої́хати: пої́ду, пої́деш.*',
    ],
    tense: 'future',
    verbs: ['бу́ти', 'піти́', 'сказа́ти'],
    gaps: [
      gap(1, 'За́втра я ___ працюва́ти.', 'бу́ду', 'Amanhã vou trabalhar.', 'бу́ти'),
      gap(2, 'Що ти ___ роби́ти?', 'бу́деш', 'O que vais fazer?', 'бу́ти'),
      gap(3, 'Ма́буть, за́втра ___ дощ.', 'бу́де', 'Amanhã provavelmente chove.', 'бу́ти'),
      gap(4, 'Ми ___ в кіно́ сього́дні вве́чері.', 'пі́демо', 'Vamos ao cinema hoje à noite.', 'піти́'),
      gap(5, 'Я ___ тобі́ за́втра.', 'скажу́', 'Digo-te amanhã.', 'сказа́ти'),
      gap(6, 'Улі́тку вони́ ___ в го́ри маши́ною.', 'пої́дуть', 'No verão eles vão de carro para a montanha.', 'пої́хати'),
      gap(7, 'Коли́ ми ___?', 'зустрі́немося', 'Quando nos encontramos?', 'зустрі́тися', ['зустрі́немся']),
      gap(8, 'Я ___ це за годи́ну, обіця́ю.', 'зроблю́', 'Faço isto numa hora, prometo.', 'зроби́ти'),
      gap(9, 'Ти ___ хліб? – Так, по доро́зі.', 'ку́пиш', '– Compras pão? – Sim, pelo caminho.', 'купи́ти'),
      gap(10, 'Ви ___ до нас на вече́рю?', 'при́йдете', 'Vêm jantar a nossa casa?', 'прийти́'),
    ],
  },
  conversation: [
    them('Приві́т! Які́ в те́бе пла́ни на за́втра?', 'Olá! Quais são os teus planos para amanhã?'),
    pick('Diga que vai trabalhar, mas à noite está livre.', 'Я бу́ду працюва́ти, але́ вве́чері ві́льна.', 'Я працюва́ла, але́ вве́чері ві́льна.', 'Я бу́ду працюва́ти, і вве́чері теж.'),
    them('Чудо́во! Ході́мо в кіно́?', 'Ótimo! Vamos ao cinema?'),
    write('Aceite e pergunte a que horas.', 'Дава́й! О котрі́й', 'Дава́й, о котрі́й годи́ні', 'Дава́й! А коли́', 'Так! О котрі́й', 'До́бре! О котрі́й годи́ні'),
    them('О сьо́мій. Де зустрі́немося?', 'Às sete. Onde nos encontramos?'),
    write('Proponha ao pé da estação.', 'Бі́ля вокза́лу', 'Дава́й бі́ля вокза́лу', 'Зустрі́немося бі́ля вокза́лу'),
    them('До́бре. А пі́сля фі́льму?', 'Está bem. E depois do filme?'),
    pick('Diga que depois vão jantar juntos.', 'По́тім пі́демо ра́зом вече́ряти.', 'По́тім ходи́ли ра́зом вече́ряти.', 'По́тім пі́деш сам вече́ряти.'),
    them('Кла́сно! Не запі́знюйся!', 'Que fixe! Não te atrases!'),
    write('Diga que está combinado, até amanhã.', 'Домо́вилися, до за́втра', 'Домо́вилися', 'До за́втра', 'Домо́вилися! До за́втра'),
  ],
}
