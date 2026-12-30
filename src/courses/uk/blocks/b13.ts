import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(13)

export const b13: Block = {
  id: 13,
  level: 3,
  title: 'A casa nova',
  words: [
    word('kukhnia', 'noun', 'ку́хня', 'cozinha', 'Ку́хня мале́нька, але́ сві́тла.', 'A cozinha é pequena, mas tem luz.'),
    word('vanna', 'noun', 'ва́нна', 'casa de banho, banheira', 'Де тут ва́нна?', 'Onde é a casa de banho?', { note: 'Para a sanita pergunta-se *Де туале́т?*' }),
    word('dveri', 'noun', 'две́рі', 'porta', 'Зачини́ две́рі, будь ла́ска.', 'Fecha a porta, por favor.', { note: 'Só existe no plural: *две́рі відчи́нені*.' }),
    word('vikno', 'noun', 'вікно́', 'janela', 'Вікно́ вихо́дить на парк.', 'A janela dá para o parque.'),
    word('kliuch', 'noun', 'ключ', 'chave', 'Я не мо́жу знайти́ ключ.', 'Não consigo encontrar a chave.'),

    word('lizhko', 'noun', 'лі́жко', 'cama', 'Лі́жко ду́же зручне́.', 'A cama é muito confortável.'),
    word('stilets', 'noun', 'стіле́ць', 'cadeira', 'Нам тре́ба ще оди́н стіле́ць.', 'Precisamos de mais uma cadeira.'),
    word('shafa', 'noun', 'ша́фа', 'armário', 'О́дяг у ша́фі.', 'A roupa está no armário.'),
    word('kholodylnyk', 'noun', 'холоди́льник', 'frigorífico', 'Молоко́ в холоди́льнику.', 'O leite está no frigorífico.'),
    word('poverkh', 'noun', 'по́верх', 'andar', 'Ми живемо́ на тре́тьому по́версі.', 'Vivemos no segundo andar.', { note: 'O rés do chão é *пе́рший по́верх*, o primeiro.' }),

    word('orenda', 'noun', 'оре́нда', 'renda, aluguer', 'Скі́льки кошту́є оре́нда?', 'Quanto é a renda?'),
    word('svitlo', 'noun', 'сві́тло', 'luz', 'Сві́тла нема́є вже годи́ну.', 'Não há luz há uma hora.'),
    word('znakhodytysia', 'verb', 'знахо́дитися', 'ficar, situar-se', 'Де знахо́диться кварти́ра?', 'Onde fica o apartamento?'),
    word('vidchyniaty', 'verb', 'відчиня́ти', 'abrir', 'Не відчиня́й вікно́, хо́лодно.', 'Não abras a janela, está frio.', { note: 'Só para portas e janelas. Um livro abre-se com *відкрива́ти*.' }),
    word('zachyniaty', 'verb', 'зачиня́ти', 'fechar', 'Магази́н зачиня́ють о дев’я́тій.', 'Fecham a loja às nove.'),

    word('stoiaty', 'verb', 'стоя́ти', 'estar de pé', 'Ла́мпа стої́ть на столі́.', 'O candeeiro está em cima da mesa.', { note: 'Os objetos «estão de pé», «deitados» (*лежа́ти*) ou «pendurados» (*висі́ти*).' }),
    word('lezhaty', 'verb', 'лежа́ти', 'estar deitado', 'Кіт лежи́ть на лі́жку.', 'O gato está deitado na cama.'),
    word('pid', 'other', 'під', 'debaixo de', 'Ключ під две́рима.', 'A chave está debaixo da porta.'),
    word('bilia', 'other', 'бі́ля', 'ao pé de', 'Стіл стої́ть бі́ля вікна́.', 'A mesa está ao pé da janela.'),
    word('zruchnyi', 'adj', 'зручни́й', 'cómodo, prático', 'Це ду́же зручни́й стіле́ць.', 'Esta cadeira é muito cómoda.', { alts: ['зручна́', 'зручне́'] }),
  ],
  phrases: [
    phrase('zdaietsia', 'Чи кварти́ра ще здає́ться?', 'O apartamento ainda está para arrendar?', 'До́брий день! Чи кварти́ра ще здає́ться?', 'Bom dia! O apartamento ainda está para arrendar?'),
    phrase('mozhna-podyvytysia', 'Мо́жна подиви́тися?', 'Posso ver?', 'Ціка́ва кварти́ра. Мо́жна подиви́тися?', 'É um apartamento interessante. Posso ver?'),
    phrase('z-novosilliam', 'З новосі́ллям!', 'Parabéns pela casa nova!', 'Це вам кві́ти. З новосі́ллям!', 'Estas flores são para vocês. Parabéns pela casa nova!'),
    phrase('ne-pratsiuie', 'У нас не працю́є опа́лення.', 'O nosso aquecimento não funciona.', 'До́брий день! У нас не працю́є опа́лення.', 'Bom dia! O nosso aquecimento não funciona.'),
  ],
  saying: saying('khata', 'Моя́ ха́та скра́ю.', 'Não é nada comigo.', 'Не кажи́ «моя́ ха́та скра́ю», допоможи́!', 'Não digas que não é nada contigo, ajuda!', { note: 'À letra: «A minha casa fica na ponta da aldeia». Diz-se como crítica a quem não se quer envolver.' }),
  slang: [
    slang('khata', 'friendly', 'ха́та', 'casa', 'Усі́ до ме́не на ха́ту!', 'Todos para minha casa!', { note: 'À letra: «casa de aldeia».' }),
    slang('barakhlo', 'rude', 'барахло́', 'tralha', 'Ви́кинь це барахло́!', 'Deita fora essa tralha!'),
  ],
  grammar: {
    title: 'Para onde, onde e de onde',
    body: [
      'Três perguntas, três respostas: *куди́?* (para onde), *де?* (onde) e *зві́дки?* (de onde).',
      'Para onde: *у* ou *на* com acusativo, ou *до* com genitivo. *Я йду на ку́хню.*',
      'Onde: *у* ou *на* com locativo. *Я на ку́хні.*',
      'De onde: *з* ou *від* com genitivo. *Я йду з ку́хні.* *Лист від ма́ми.*',
      '*Бі́ля* e *навпро́ти* pedem genitivo: *бі́ля вікна́*. *Під*, *над*, *за* e *пе́ред* pedem instrumental quando a coisa está parada: *під столо́м*.',
      'No locativo, o *і* de *стіл* passa a *о*: *на столі́*. *Холоди́льник* faz *у холоди́льнику*.',
    ],
    tense: 'present',
    verbs: ['стоя́ти', 'лежа́ти'],
    gaps: [
      gap(1, 'Ма́ма на ___.', 'ку́хні', 'A mãe está na cozinha.', 'ку́хня'),
      gap(2, 'Я йду на ___.', 'ку́хню', 'Vou para a cozinha.', 'ку́хня'),
      gap(3, 'Стіл стої́ть бі́ля ___.', 'вікна́', 'A mesa está ao pé da janela.', 'вікно́'),
      gap(4, 'Кіт сиди́ть під ___.', 'столо́м', 'O gato está debaixo da mesa.', 'стіл'),
      gap(5, 'Ключ на ___.', 'столі́', 'A chave está na mesa.', 'стіл'),
      gap(6, 'Я що́йно з ___.', 'робо́ти', 'Acabei de chegar do trabalho.', 'робо́та'),
      gap(7, 'Це лист від ___.', 'сестри́', 'É uma carta da minha irmã.', 'сестра́'),
      gap(8, 'Кни́жка ___ на лі́жку.', 'лежи́ть', 'O livro está em cima da cama.', 'лежа́ти'),
      gap(9, 'Вони́ ___ бі́ля двере́й.', 'стоя́ть', 'Eles estão de pé junto à porta.', 'стоя́ти'),
      gap(10, 'О́дяг у ___.', 'ша́фі', 'A roupa está no armário.', 'ша́фа'),
    ],
  },
  conversation: [
    write('Pergunte se o apartamento ainda está para arrendar.', 'Чи кварти́ра ще здає́ться', 'До́брий день! Чи кварти́ра ще здає́ться', 'Кварти́ра ще здає́ться', 'До́брий день, кварти́ра ще здає́ться'),
    them('Так, здає́ться. Дві кімна́ти, ку́хня і ва́нна.', 'Sim, está. Duas assoalhadas, cozinha e casa de banho.'),
    pick('Pergunte onde fica.', 'А де вона́ знахо́диться?', 'А куди́ вона́ йде?', 'А зві́дки вона́?'),
    them('Бі́ля па́рку, на тре́тьому по́версі.', 'Ao pé do parque, no segundo andar.'),
    write('Pergunte quanto é a renda.', 'Скі́льки кошту́є оре́нда', 'А скі́льки кошту́є оре́нда', 'Скі́льки кошту́є кварти́ра', 'А скі́льки кошту́є кварти́ра'),
    them('Де́сять ти́сяч на мі́сяць.', 'Dez mil por mês.'),
    pick('Pergunte se o frigorífico funciona.', 'А холоди́льник працю́є?', 'А холоди́льник лежи́ть?', 'А холоди́льник здає́ться?'),
    them('Так, усе́ нове́.', 'Sim, é tudo novo.'),
    write('Pergunte se pode ver.', 'Мо́жна подиви́тися', 'А мо́жна подиви́тися', 'Чудо́во! Мо́жна подиви́тися', 'Мо́жна її́ подиви́тися'),
    them('Звича́йно, прихо́дьте за́втра.', 'Claro, venha amanhã.'),
  ],
}
