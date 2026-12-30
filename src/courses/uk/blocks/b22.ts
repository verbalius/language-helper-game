import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(22)

export const b22: Block = {
  id: 22,
  level: 5,
  title: 'Notícias e sociedade',
  words: [
    word('derzhava', 'noun', 'держа́ва', 'Estado', 'Держа́ва допомага́є шко́лам.', 'O Estado ajuda as escolas.'),
    word('uriad', 'noun', 'у́ряд', 'governo', 'У́ряд ви́рішив зміни́ти зако́н.', 'O governo decidiu mudar a lei.'),
    word('zakon', 'noun', 'зако́н', 'lei', 'Це нови́й зако́н.', 'É uma lei nova.'),
    word('viina', 'noun', 'війна́', 'guerra', 'Війна́ зміни́ла ї́хнє життя́.', 'A guerra mudou a vida deles.', { note: 'É um tema próximo de quase todas as famílias. Ouça mais do que pergunte.' }),
    word('myr', 'noun', 'мир', 'paz', 'Ми всі хо́чемо ми́ру.', 'Todos queremos paz.'),

    word('svit', 'noun', 'світ', 'mundo', 'Вона́ об’ї́здила весь світ.', 'Ela correu o mundo inteiro.'),
    word('narod', 'noun', 'наро́д', 'povo', 'Це наро́дна пі́сня.', 'É uma canção popular.'),
    word('suspilstvo', 'noun', 'суспі́льство', 'sociedade', 'Суспі́льство змі́нюється.', 'A sociedade está a mudar.'),
    word('zhyttia', 'noun', 'життя́', 'vida', 'Таке́ життя́.', 'É a vida.'),
    word('pravo', 'noun', 'пра́во', 'direito', 'Ти ма́єш пра́во зна́ти.', 'Tens o direito de saber.'),

    word('svoboda', 'noun', 'свобо́да', 'liberdade', 'Свобо́да важли́ва для всіх.', 'A liberdade é importante para todos.', { alts: ['во́ля'] }),
    word('hazeta', 'noun', 'газе́та', 'jornal', 'Діду́сь щодня́ чита́є газе́ту.', 'O avô lê o jornal todos os dias.'),
    word('statysia', 'verb', 'ста́тися', 'acontecer', 'Що ста́лося?', 'O que aconteceu?'),
    word('povidomliaty', 'verb', 'повідомля́ти', 'informar', 'Газе́ти повідомля́ють про це щодня́.', 'Os jornais informam sobre isso todos os dias.'),
    word('dopomohty', 'verb', 'допомогти́', 'ajudar (uma vez)', 'Сусі́ди допомогли́ нам.', 'Os vizinhos ajudaram-nos.'),

    word('zakhyshchaty', 'verb', 'захища́ти', 'defender', 'Вони́ захища́ють свою́ краї́ну.', 'Eles defendem o seu país.'),
    word('yakyi', 'other', 'яки́й', 'qual, que', 'Чолові́к, яки́й тут живе́, – лі́кар.', 'O homem que vive aqui é médico.', { alts: ['яка́', 'яке́'] }),
    word('ostannii', 'adj', 'оста́нній', 'último', 'Ти чув оста́нні нови́ни?', 'Ouviste as últimas notícias?', { alts: ['оста́ння', 'оста́ннє'] }),
    word('vilnyi', 'adj', 'ві́льний', 'livre', 'Ми ві́льні лю́ди.', 'Somos pessoas livres.', { alts: ['ві́льна', 'ві́льне'] }),
    word('spilnyi', 'adj', 'спі́льний', 'comum, em conjunto', 'У нас бага́то спі́льного.', 'Temos muito em comum.', { alts: ['спі́льна', 'спі́льне'] }),
  ],
  phrases: [
    phrase('shcho-novoho', 'Що ново́го?', 'O que há de novo?', 'Приві́т! Що ново́го? – Та нічо́го.', '– Olá! O que há de novo? – Olha, nada.'),
    phrase('ty-chuv', 'Ти чув, що ста́лося?', 'Ouviste o que aconteceu?', 'Ти чув, що ста́лося? – Ні, розкажи́!', '– Ouviste o que aconteceu? – Não, conta!', { note: 'A uma mulher: *Ти чу́ла?*' }),
    phrase('nemozhe-buty', 'Не мо́же бу́ти!', 'Não pode ser!', 'Вони́ одружи́лися. – Не мо́же бу́ти!', '– Eles casaram-se. – Não pode ser!'),
    phrase('slava-ukraini', 'Сла́ва Украї́ні!', 'Glória à Ucrânia!', 'Сла́ва Украї́ні! – Геро́ям сла́ва!', '– Glória à Ucrânia! – Glória aos heróis!', { note: 'Saudação patriótica. Responde-se *Геро́ям сла́ва!*' }),
  ],
  saying: saying('pravda', 'Пра́вда о́чі ко́ле.', 'A verdade dói.', 'Не се́рдься на ньо́го. Пра́вда о́чі ко́ле.', 'Não te zangues com ele. A verdade dói.', { note: 'À letra: «A verdade pica os olhos».' }),
  slang: [
    slang('feik', 'friendly', 'фейк', 'notícia falsa, falso', 'Це фейк, не вір!', 'É falso, não acredites!'),
    slang('khaip', 'friendly', 'хайп', 'moda passageira, sensação', 'Навко́ло цього́ вели́кий хайп.', 'Há uma grande sensação à volta disto.'),
  ],
  grammar: {
    title: 'O homem que…: яки́й',
    body: [
      '*Яки́й* pergunta «qual» e também liga frases, como o nosso «que»: *Кни́жка, яка́ лежи́ть на столі́, моя́.*',
      'O género e o número vêm da palavra anterior: *чолові́к, яки́й… жі́нка, яка́… мі́сто, яке́… лю́ди, які́…*',
      'O caso vem do papel na segunda frase: *Кни́жка, яку́ я чита́ю* (leio-a, acusativo). *Друг, з яки́м я живу́* (vivo com ele, instrumental).',
      'Para «aquilo que», use *те, що*: *Я зроби́в те, що міг.*',
      'Para um lugar, use *де*: *мі́сто, де я народи́вся*.',
      'Ponha vírgula antes e depois desta parte da frase.',
    ],
    tables: [{ title: 'Que, o qual', rows: [['masculino', 'яки́й'], ['feminino', 'яка́'], ['neutro', 'яке́'], ['plural', 'які́'], ['feminino, acusativo', 'яку́'], ['pessoa masculina, acusativo', 'яко́го'], ['com quem (masculino)', 'з яки́м'], ['com quem (feminino)', 'з яко́ю']] }],
    gaps: [
      gap(1, 'Чолові́к, ___ тут живе́, – мій друг.', 'яки́й', 'O homem que vive aqui é meu amigo.', 'яки́й'),
      gap(2, 'Жі́нка, ___ нам допомогла́, – лі́карка.', 'яка́', 'A mulher que nos ajudou é médica.', 'яки́й'),
      gap(3, 'Кни́жка, ___ я чита́ю, ду́же ціка́ва.', 'яку́', 'O livro que estou a ler é muito interessante.', 'яки́й'),
      gap(4, 'Лю́ди, ___ тут працю́ють, ду́же до́брі.', 'які́', 'As pessoas que trabalham aqui são muito boas.', 'яки́й'),
      gap(5, 'Мі́сто, ___ я народи́вся, мале́ньке.', 'де', 'A cidade onde nasci é pequena.', 'onde', ['у яко́му', 'в яко́му']),
      gap(6, 'Друг, з ___ я живу́, – ку́хар.', 'яки́м', 'O amigo com quem vivo é cozinheiro.', 'яки́й'),
      gap(7, 'Це все, ___ я зна́ю.', 'що', 'É tudo o que sei.', 'que'),
      gap(8, 'Вікно́, ___ вихо́дить на парк, відчи́нене.', 'яке́', 'A janela que dá para o parque está aberta.', 'яки́й'),
      gap(9, 'Що ___ вчо́ра?', 'ста́лося', 'O que aconteceu ontem?', 'ста́тися'),
      gap(10, 'Дру́зі ___ нам із докуме́нтами.', 'допомогли́', 'Os amigos ajudaram-nos com os documentos.', 'допомогти́'),
    ],
  },
  conversation: [
    them('Приві́т! Що ново́го?', 'Olá! O que há de novo?'),
    write('Pergunte se ouviu as últimas notícias.', 'Ти чув оста́нні нови́ни', 'Ти чу́ла оста́нні нови́ни', 'Приві́т! Ти чув оста́нні нови́ни', 'Приві́т! Ти чу́ла оста́нні нови́ни'),
    them('Ні, а що ста́лося?', 'Não, o que aconteceu?'),
    pick('Diga que há uma nova lei que ajuda as famílias.', 'Є нови́й зако́н, яки́й допомага́є сі́м’ям.', 'Є нови́й зако́н, яка́ допомага́є сі́м’ям.', 'Є нова́ газе́та, яка́ живе́ тут.'),
    them('Не мо́же бу́ти! Де ти це чита́ла?', 'Não pode ser! Onde leste isso?'),
    pick('Diga que foi no jornal que o avô lê.', 'У газе́ті, яку́ чита́є діду́сь.', 'У газе́ті, яки́й чита́є діду́сь.', 'У діду́ся, яки́й чита́є мене́.'),
    them('А це не фейк?', 'E não é falso?'),
    write('Diga que não, que é verdade.', 'Ні, це пра́вда', 'Ні, пра́вда', 'Це пра́вда'),
    them('Чудо́ва новина́! Надішле́ш посила́ння?', 'Que ótima notícia! Envias o link?'),
    write('Aceite.', 'Звича́йно', 'Так, звича́йно', 'До́бре', 'Так, за́раз надішлю́', 'Так'),
  ],
}
