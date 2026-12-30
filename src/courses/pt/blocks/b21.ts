import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(21)

export const b21: Block = {
  id: 21,
  level: 5,
  title: 'Футбол і захоплення',
  words: [
    word('jogo', 'noun', 'o jogo', 'гра, матч', 'A que horas é o jogo?', 'О котрій матч?'),
    word('equipa', 'noun', 'a equipa', 'команда', 'A nossa equipa joga melhor.', 'Наша команда грає краще.'),
    word('ganhar', 'verb', 'ganhar', 'вигравати; заробляти', 'Ganhámos dois a um!', 'Ми виграли два – один!'),
    word('melhor', 'adj', 'melhor', 'кращий; найкращий', 'Foi o melhor jogo do ano.', 'Це був найкращий матч року.'),
    word('tao', 'adv', 'tão', 'такий, настільки', 'Não é tão fácil como parece.', 'Це не так легко, як здається.', { note: '*Tão* – перед прикметником чи прислівником, *tanto* – з дієсловом чи іменником.' }),

    word('golo', 'noun', 'o golo', 'гол', 'Marcou um golo no último minuto.', 'Він забив гол на останній хвилині.'),
    word('jogar', 'verb', 'jogar', 'грати (у гру)', 'Jogo à bola aos domingos.', 'Щонеділі я граю у футбол.'),
    word('adepto', 'noun', 'o adepto', 'уболівальник', 'Os adeptos cantaram o jogo todo.', 'Уболівальники співали весь матч.', { alts: ['a adepta'] }),
    word('forte', 'adj', 'forte', 'сильний', 'Eles são mais fortes do que nós.', 'Вони сильніші за нас.'),
    word('contra', 'other', 'contra', 'проти', 'Jogamos contra os primeiros.', 'Ми граємо проти лідерів.'),

    word('arbitro', 'noun', 'o árbitro', 'суддя (у спорті)', 'A culpa foi do árbitro!', 'Винен суддя!'),
    word('empatar', 'verb', 'empatar', 'зіграти внічию', 'Empatámos a zero.', 'Ми зіграли нуль – нуль.'),
    word('injusto', 'adj', 'injusto', 'несправедливий', 'O resultado foi injusto.', 'Результат був несправедливий.', { alts: ['injusta'] }),
    word('derrota', 'noun', 'a derrota', 'поразка', 'Foi a pior derrota da época.', 'Це була найгірша поразка сезону.'),
    word('menos', 'adv', 'menos', 'менше', 'Este ano treino menos.', 'Цього року я тренуюся менше.'),

    word('treino', 'noun', 'o treino', 'тренування', 'O treino de hoje foi duro.', 'Сьогоднішнє тренування було важким.'),
    word('treinar', 'verb', 'treinar', 'тренуватися', 'Treinamos três vezes por semana.', 'Ми тренуємося тричі на тиждень.'),
    word('correr', 'verb', 'correr', 'бігати', 'Corro à beira-rio de manhã.', 'Уранці я бігаю біля річки.'),
    word('apoiar', 'verb', 'apoiar', 'підтримувати', 'Apoio esta equipa desde miúdo.', 'Я вболіваю за цю команду з дитинства.'),
    word('favorito', 'adj', 'favorito', 'улюблений', 'Qual é o teu jogador favorito?', 'Хто твій улюблений гравець?', { alts: ['favorita', 'preferido'] }),
  ],
  phrases: [
    phrase('ganhou', 'Quem é que ganhou?', 'Хто виграв?', 'Não vi o jogo. Quem é que ganhou?', 'Я не бачив матчу. Хто виграв?', { alts: ['Quem ganhou'] }),
    phrase('ficou', 'Quanto ficou?', 'Який рахунок?', 'O jogo já acabou? Quanto ficou?', 'Матч уже закінчився? Який рахунок?'),
    phrase('clube', 'És de que clube?', 'За який клуб уболіваєш?', 'E tu, és de que clube?', 'А ти за який клуб уболіваєш?', { note: 'Питання майже обов’язкове. Можна відповісти: *Não ligo a futebol* – «Я не цікавлюся футболом».', alts: ['De que clube és'] }),
    phrase('tempos', 'O que fazes nos tempos livres?', 'Що ти робиш у вільний час?', 'Além de trabalhar, o que fazes nos tempos livres?', 'Окрім роботи, що ти робиш у вільний час?'),
  ],
  saying: saying('tudo', 'Quem tudo quer tudo perde.', 'Хто хоче всього, той усе втрачає.', 'Quis marcar sozinho e falhou. Quem tudo quer tudo perde.', 'Хотів забити сам і схибив. Хто хоче всього, той усе втрачає.'),
  slang: [
    slang('baile', 'friendly', 'dar um baile', 'розгромити, обіграти в одні ворота', 'Demos-lhes um baile: cinco a zero!', 'Ми їх розгромили: п’ять – нуль!'),
    slang('frango', 'friendly', 'dar um frango', 'пропустити «пенку»', 'O guarda-redes deu um frango!', 'Воротар пропустив «пенку»!', { note: 'Дослівно «дати курча».' }),
  ],
  grammar: {
    title: 'Порівняння',
    verbs: [],
    body: [
      '«Більш ніж» – *mais … do que*, «менш ніж» – *menos … do que*: *Ele é mais alto do que eu.* У розмові часто просто *que*.',
      '«Такий само, як» – *tão … como*: *Sou tão rápido como tu.* З іменником – *tanto(s) … como*: *Tenho tantos livros como tu.*',
      'Особливі форми: *bom → melhor, mau → pior, grande → maior*. А «менший» у Португалії – *mais pequeno*.',
      '«Найкращий» – з артиклем: *o melhor jogador da equipa*. Після нього *de*: *o mais alto da turma*.',
      '«Дуже-дуже» – *-íssimo*: *lindíssimo, caríssimo, ótimo*.',
    ],
    gaps: [
      gap(1, 'Ele é ___ alto do que eu.', 'mais', 'Він вищий за мене.', '«більш»'),
      gap(2, 'Sou tão rápido ___ tu.', 'como', 'Я такий само швидкий, як ти.'),
      gap(3, 'Este jogo foi ___ do que o outro.', 'melhor', 'Цей матч був кращий за інший.', 'bom'),
      gap(4, 'Hoje jogaram ___ do que ontem.', 'pior', 'Сьогодні вони зіграли гірше, ніж учора.', 'mal'),
      gap(5, 'O teu estádio é ___ do que o nosso.', 'maior', 'Ваш стадіон більший за наш.', 'grande'),
      gap(6, 'Ela corre mais depressa ___ que eu.', 'do', 'Вона бігає швидше за мене.'),
      gap(7, 'Não é ___ caro como pensava.', 'tão', 'Це не так дорого, як я думав.'),
      gap(8, 'Tenho ___ amigos como tu.', 'tantos', 'У мене стільки ж друзів, скільки в тебе.', 'tanto'),
      gap(9, 'És o melhor jogador ___ equipa.', 'da', 'Ти найкращий гравець команди.', 'de + артикль'),
      gap(10, 'Este ano ganhámos ___ jogos do que no ano passado.', 'menos', 'Цього року ми виграли менше матчів, ніж торік.', '«менше»'),
      gap(11, 'O João é o ___ alto de todos.', 'mais', 'Жуан найвищий за всіх.'),
      gap(12, 'Foi a ___ derrota de sempre.', 'pior', 'Це була найгірша поразка за всю історію.', 'mau'),
    ],
  },
  conversation: [
    them('Viste o jogo ontem?', 'Бачив учора матч?'),
    write('Скажіть, що не бачили, і спитайте, хто виграв.', 'Não vi. Quem é que ganhou?', 'Não. Quem é que ganhou?', 'Não vi. Quem ganhou?', 'Não. Quem ganhou?', 'Não, quem é que ganhou?', 'Não, quem ganhou?', 'Não vi, quem ganhou?', 'Não vi, quem é que ganhou?'),
    them('Empatámos! Um golo no último minuto… contra nós!', 'Внічию! Гол на останній хвилині… у наші ворота!'),
    pick('Поспівчувайте: як несправедливо!', 'Que injusto! A nossa equipa é mais forte.', 'Que injusto! A nossa equipa é mais forte como.', 'Que favorito! A nossa equipa é mais derrota.'),
    them('A culpa foi do árbitro. E tu, jogas à bola?', 'Винен суддя. А ти граєш у футбол?'),
    pick('Скажіть, що ні: вам більше подобається бігати.', 'Não, gosto mais de correr.', 'Não, gosto tão de correr.', 'Não, gosto maior de correr.'),
    them('Correr? Isso é tão aborrecido como ver o empate de ontem!', 'Бігати? Це так само нудно, як учорашня нічия!'),
    write('Заперечте: це краще, ніж футбол!', 'É melhor do que futebol', 'É melhor do que o futebol', 'É melhor que futebol', 'É melhor que o futebol', 'Não, é melhor do que futebol', 'Não, é melhor do que o futebol', 'Não, é melhor que o futebol', 'Não, é melhor que futebol'),
    them('Que lata! Vem ver o próximo jogo comigo.', 'Яке нахабство! Приходь дивитися наступний матч зі мною.'),
    pick('Погодьтеся: цього разу виграємо!', 'Combinado! Desta vez ganhamos.', 'Combinado! Desta vez ganhámos ontem.', 'Combinado! Desta vez perdemos melhor do que.'),
  ],
}
