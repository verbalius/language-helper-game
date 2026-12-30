import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(5)

export const b05: Block = {
  id: 5,
  level: 1,
  title: 'Na cidade',
  words: [
    word('misto', 'noun', 'мі́сто', 'cidade', 'Львів – ду́же га́рне мі́сто.', 'Lviv é uma cidade muito bonita.'),
    word('vulytsia', 'noun', 'ву́лиця', 'rua', 'Я живу́ на цій ву́лиці.', 'Vivo nesta rua.'),
    word('ploshcha', 'noun', 'пло́ща', 'praça', 'Кафе́ на пло́щі.', 'O café fica na praça.'),
    word('tsentr', 'noun', 'центр', 'centro', 'Ми за́раз у це́нтрі.', 'Agora estamos no centro.'),
    word('vokzal', 'noun', 'вокза́л', 'estação', 'Де тут вокза́л?', 'Onde fica a estação?'),

    word('zupynka', 'noun', 'зупи́нка', 'paragem', 'Зупи́нка там, бі́ля магази́ну.', 'A paragem é ali, ao pé da loja.'),
    word('avtobus', 'noun', 'авто́бус', 'autocarro', 'Авто́бус уже́ тут.', 'O autocarro já cá está.'),
    word('mashyna', 'noun', 'маши́на', 'carro', 'Твоя́ маши́на на ву́лиці?', 'O teu carro está na rua?', { alts: ['авто́'] }),
    word('apteka', 'noun', 'апте́ка', 'farmácia', 'Апте́ка право́руч.', 'A farmácia é à direita.'),
    word('shkola', 'noun', 'шко́ла', 'escola', 'Ді́ти за́раз у шко́лі.', 'As crianças estão agora na escola.'),

    word('livoruch', 'adv', 'ліво́руч', 'à esquerda', 'Банк ліво́руч.', 'O banco é à esquerda.'),
    word('pravoruch', 'adv', 'право́руч', 'à direita', 'По́тім право́руч.', 'Depois, à direita.'),
    word('priamo', 'adv', 'пря́мо', 'em frente', 'Іді́ть пря́мо.', 'Vá em frente.'),
    word('daleko', 'adv', 'дале́ко', 'longe', 'Це дале́ко?', 'É longe?'),
    word('blyzko', 'adv', 'бли́зько', 'perto', 'Ні, це зо́всім бли́зько.', 'Não, é mesmo perto.'),

    word('tam', 'adv', 'там', 'ali, lá', 'Там є кафе́.', 'Há ali um café.'),
    word('u', 'other', 'у', 'em', 'Вона́ живе́ у Льво́ві.', 'Ela vive em Lviv.', { alts: ['в'], note: '*У* e *в* são a mesma palavra. Escolhe-se a que soa melhor entre os sons vizinhos.' }),
    word('na', 'other', 'на', 'em cima de, em', 'Ка́ва на столі́.', 'O café está na mesa.'),
    word('ity', 'verb', 'іти́', 'ir a pé', 'Куди́ ти йдеш?', 'Para onde vais?', { alts: ['йти'] }),
    word('chekaty', 'verb', 'чека́ти', 'esperar', 'Я чека́ю на зупи́нці.', 'Estou à espera na paragem.'),
  ],
  phrases: [
    phrase('yak-proity', 'Як пройти́ до вокза́лу?', 'Como se vai para a estação?', 'Ви́бачте, як пройти́ до вокза́лу?', 'Desculpe, como se vai para a estação?'),
    phrase('vybachte', 'Ви́бачте, де тут апте́ка?', 'Desculpe, onde há aqui uma farmácia?', 'Ви́бачте, де тут апте́ка? – Ось там.', '– Desculpe, onde há aqui uma farmácia? – Ali.'),
    phrase('zablukav', 'Я заблука́в.', 'Perdi-me.', 'Допоможі́ть, будь ла́ска! Я заблука́в.', 'Ajude-me, por favor! Perdi-me.', { note: 'Uma mulher diz *Я заблука́ла*.' }),
    phrase('pishky', 'П’ять хвили́н пі́шки.', 'Cinco minutos a pé.', 'Це дале́ко? – Ні, п’ять хвили́н пі́шки.', '– É longe? – Não, cinco minutos a pé.'),
  ],
  saying: saying('yazyk', 'Язи́к до Ки́єва доведе́.', 'Quem tem boca vai a Roma.', 'Не зна́єш, де це? Запита́й! Язи́к до Ки́єва доведе́.', 'Não sabes onde é? Pergunta! Quem tem boca vai a Roma.', { note: 'À letra: «A língua leva-te até Kyiv».' }),
  slang: [
    slang('tachka', 'friendly', 'та́чка', 'bólide, carro', 'Кла́сна та́чка!', 'Que grande bólide!', { note: 'À letra: «carrinho de mão».' }),
    slang('pohnaly', 'friendly', 'Погна́ли!', 'Vamos embora! Siga!', 'Усі́ тут? Погна́ли!', 'Já cá estão todos? Siga!'),
  ],
  grammar: {
    title: 'O locativo: onde está',
    body: [
      'Para dizer onde algo está, use *у (в)* para «dentro de» e *на* para «em cima de» ou lugares abertos. A palavra que se segue muda para o caso locativo.',
      'A terminação mais comum é *-і*: *шко́ла – у шко́лі*, *вокза́л – на вокза́лі*, *мі́сто – у мі́сті*.',
      'Antes de *-і*, algumas consoantes mudam: *апте́ка – в апте́ці*, *по́друга – по́друзі*. É *к* para *ц*, *г* para *з*, *х* para *с*.',
      'Muitos masculinos curtos fazem *-у*: *у саду́*, *у снігу́*.',
      'Diz-se *на* com *робо́та*, *вокза́л*, *по́шта* e *ри́нок*: *Я на робо́ті.*',
      '*Іти́* é ir a pé: *я йду, ти йдеш, він іде́*.',
    ],
    tense: 'present',
    verbs: ['іти́', 'чека́ти'],
    gaps: [
      gap(1, 'Ді́ти у ___.', 'шко́лі', 'As crianças estão na escola.', 'шко́ла'),
      gap(2, 'Він чека́є на ___.', 'зупи́нці', 'Ele está à espera na paragem.', 'зупи́нка'),
      gap(3, 'Ми в ___.', 'апте́ці', 'Estamos na farmácia.', 'апте́ка'),
      gap(4, 'Вона́ живе́ в ___.', 'мі́сті', 'Ela vive na cidade.', 'мі́сто'),
      gap(5, 'Я на ___.', 'вокза́лі', 'Estou na estação.', 'вокза́л'),
      gap(6, 'Кафе́ на ___.', 'пло́щі', 'O café fica na praça.', 'пло́ща'),
      gap(7, 'Куди́ ви ___?', 'йдете́', 'Para onde vão?', 'іти́'),
      gap(8, 'Я ___ на ри́нок.', 'йду', 'Vou ao mercado.', 'іти́'),
      gap(9, 'Ми ___ авто́бус.', 'чека́ємо', 'Estamos à espera do autocarro.', 'чека́ти'),
      gap(10, 'Я живу́ на цій ___.', 'ву́лиці', 'Vivo nesta rua.', 'ву́лиця'),
    ],
  },
  conversation: [
    write('Peça desculpa e pergunte onde é a farmácia.', 'Ви́бачте, де тут апте́ка', 'Ви́бачте, де апте́ка', 'Ви́бачте, а де тут апте́ка', 'Перепро́шую, де тут апте́ка', 'Перепро́шую, де апте́ка', 'Проба́чте, де тут апте́ка'),
    them('Апте́ка? Іді́ть пря́мо, по́тім ліво́руч.', 'A farmácia? Vá em frente e depois à esquerda.'),
    write('Pergunte se é longe.', 'Це дале́ко', 'А це дале́ко', 'Дале́ко', 'Чи це дале́ко'),
    them('Ні, п’ять хвили́н пі́шки.', 'Não, cinco minutos a pé.'),
    pick('Confirme: em frente e depois à esquerda?', 'Пря́мо, а по́тім ліво́руч?', 'Пря́мо, а по́тім право́руч?', 'Ліво́руч, а по́тім пря́мо?'),
    them('Так. Апте́ка на пло́щі.', 'Sim. A farmácia fica na praça.'),
    pick('Pergunte se há lá uma paragem.', 'А там є зупи́нка?', 'А там є вокза́л?', 'А де моя́ маши́на?'),
    them('Так, авто́бус там.', 'Sim, o autocarro é ali.'),
    write('Agradeça.', 'Дя́кую', 'Ду́же дя́кую', 'Дя́кую, до поба́чення'),
  ],
}
