import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(10)

export const b10: Block = {
  id: 10,
  level: 2,
  title: 'Tempo livre',
  words: [
    word('pohoda', 'noun', 'пого́да', 'tempo (que faz)', 'Сього́дні га́рна пого́да.', 'Hoje está bom tempo.'),
    word('sontse', 'noun', 'со́нце', 'sol', 'Со́нце сві́тить.', 'O sol está a brilhar.'),
    word('doshch', 'noun', 'дощ', 'chuva', 'Іде́ дощ.', 'Está a chover.', { note: 'À letra: «A chuva vai».' }),
    word('snih', 'noun', 'сніг', 'neve', 'Узи́мку тут бага́то сні́гу.', 'No inverno há aqui muita neve.'),
    word('more', 'noun', 'мо́ре', 'mar', 'Мо́ре сього́дні холо́дне.', 'O mar está frio hoje.'),

    word('park', 'noun', 'парк', 'parque', 'Ми гуля́ли в па́рку.', 'Andámos a passear no parque.'),
    word('vykhidnyi', 'noun', 'вихідни́й', 'dia de folga', 'За́втра в ме́не вихідни́й.', 'Amanhã tenho folga.', { note: 'O plural *вихідні́* é «fim de semana».' }),
    word('muzyka', 'noun', 'му́зика', 'música', 'Яку́ му́зику ти лю́биш?', 'De que música gostas?', { note: '*Музи́ка*, com outra acentuação, é «músico».' }),
    word('pisnia', 'noun', 'пі́сня', 'canção', 'Це моя́ улю́блена пі́сня.', 'Esta é a minha canção preferida.'),
    word('knyzhka', 'noun', 'кни́жка', 'livro', 'Кни́жка на столі́.', 'O livro está na mesa.', { alts: ['кни́га'] }),

    word('hraty', 'verb', 'гра́ти', 'jogar, tocar', 'Він гра́є на гіта́рі.', 'Ele toca guitarra.', { note: 'Um jogo leva *у*: *гра́ти у футбо́л*. Um instrumento leva *на*.' }),
    word('huliaty', 'verb', 'гуля́ти', 'passear', 'Я люблю́ гуля́ти бі́ля мо́ря.', 'Gosto de passear junto ao mar.'),
    word('slukhaty', 'verb', 'слу́хати', 'ouvir', 'Ми слу́хаємо му́зику.', 'Estamos a ouvir música.'),
    word('bihaty', 'verb', 'бі́гати', 'correr', 'Вра́нці я бі́гаю.', 'De manhã corro.'),
    word('plavaty', 'verb', 'пла́вати', 'nadar', 'Ти вмі́єш пла́вати?', 'Sabes nadar?'),

    word('sydity', 'verb', 'сиді́ти', 'estar sentado', 'Ми сидимо́ в кафе́.', 'Estamos sentados no café.'),
    word('umity', 'verb', 'вмі́ти', 'saber fazer', 'Я не вмі́ю готува́ти.', 'Não sei cozinhar.', { alts: ['умі́ти'] }),
    word('kholodno', 'adv', 'хо́лодно', 'está frio', 'На ву́лиці хо́лодно.', 'Lá fora está frio.'),
    word('teplo', 'adv', 'те́пло', 'está calor, está ameno', 'Тут те́пло.', 'Aqui está quentinho.'),
    word('inodi', 'adv', 'і́ноді', 'às vezes', 'І́ноді ми гра́ємо в ша́хи.', 'Às vezes jogamos xadrez.', { alts: ['і́нколи'] }),
  ],
  phrases: [
    phrase('yaka-pohoda', 'Яка́ сього́дні пого́да?', 'Como está o tempo hoje?', 'Яка́ сього́дні пого́да? – Те́пло!', '– Como está o tempo hoje? – Está calor!'),
    phrase('u-vilnyi-chas', 'Що ти ро́биш у ві́льний час?', 'O que fazes nos tempos livres?', 'Що ти ро́биш у ві́льний час? – Чита́ю.', '– O que fazes nos tempos livres? – Leio.'),
    phrase('pishly', 'Ході́мо гуля́ти!', 'Vamos passear!', 'Со́нце сві́тить! Ході́мо гуля́ти!', 'Está sol! Vamos passear!', { note: 'Coloquialmente também se diz *Пішли́!*' }),
    phrase('meni-podobaietsia', 'Мені́ подо́бається ця пі́сня.', 'Gosto desta canção.', 'Мені́ подо́бається ця пі́сня. Хто співа́є?', 'Gosto desta canção. Quem canta?', { note: 'À letra: «Esta canção agrada-me». Para algo novo é mais natural do que *люби́ти*.' }),
  ],
  saying: saying('pohoda', 'Нема́є пога́ної пого́ди, є пога́ний о́дяг.', 'Não há mau tempo, há é roupa má.', 'Дощ? Нічо́го! Нема́є пога́ної пого́ди, є пога́ний о́дяг.', 'Chuva? Não faz mal! Não há mau tempo, há é roupa má.'),
  slang: [
    slang('kaif', 'friendly', 'кайф', 'maravilha, que bom', 'Мо́ре, со́нце… Кайф!', 'Mar, sol… Que maravilha!'),
    slang('chylyty', 'friendly', 'чи́лити', 'relaxar, estar na boa', 'Сього́дні ми про́сто чи́лимо.', 'Hoje estamos só na boa.', { note: 'Vem do inglês «chill».' }),
  ],
  grammar: {
    title: 'O presente dos verbos em -ити e -іти',
    body: [
      'Já conhece *люблю́, лю́биш*. É o segundo grupo de verbos: as terminações têm *-и-* em vez de *-є-*.',
      '*Роби́ти: роблю́, ро́биш, ро́бить, ро́бимо, ро́бите, ро́блять.*',
      'Na forma *я*, a consoante muda muitas vezes: *сиді́ти – сиджу́*, *ходи́ти – ходжу́*, *проси́ти – прошу́*.',
      'Depois de *б, п, в, м*, aparece um *л*: *люблю́, лю́блять; сплю, сплять*.',
      'O tempo diz-se sem sujeito: *Хо́лодно.* – «Está frio.» No passado junta-se *було́*: *Було́ хо́лодно.*',
      '*Подо́батися* funciona como o nosso «agradar»: *Мені́ подо́бається мо́ре*, *Мені́ подо́баються пісні́*.',
    ],
    tense: 'present',
    verbs: ['роби́ти', 'сиді́ти'],
    gaps: [
      gap(1, 'Що ти ___?', 'ро́биш', 'O que estás a fazer?', 'роби́ти'),
      gap(2, 'Я нічо́го не ___.', 'роблю́', 'Não estou a fazer nada.', 'роби́ти'),
      gap(3, 'Вони́ ___ в па́рку.', 'сидя́ть', 'Eles estão sentados no parque.', 'сиді́ти'),
      gap(4, 'Я ___ вдо́ма.', 'сиджу́', 'Estou em casa (sentado).', 'сиді́ти'),
      gap(5, 'Ви ___ му́зику?', 'лю́бите', 'Gosta de música?', 'люби́ти'),
      gap(6, 'Ді́ти вже ___.', 'сплять', 'As crianças já estão a dormir.', 'спа́ти'),
      gap(7, 'Ми ___ украї́нською.', 'гово́римо', 'Falamos ucraniano.', 'говори́ти'),
      gap(8, 'Вчо́ра ___ хо́лодно.', 'було́', 'Ontem estava frio.', 'бу́ти'),
      gap(9, 'Мені́ ___ це мі́сто.', 'подо́бається', 'Gosto desta cidade.', 'подо́батися'),
      gap(10, 'Він ___ у футбо́л.', 'гра́є', 'Ele joga futebol.', 'гра́ти'),
    ],
  },
  conversation: [
    them('Приві́т! Що ро́биш?', 'Olá! O que estás a fazer?'),
    write('Diga que está em casa e a ler.', 'Я вдо́ма, чита́ю', 'Сиджу́ вдо́ма, чита́ю', 'Я сиджу́ вдо́ма і чита́ю', 'Я вдо́ма і чита́ю', 'Я чита́ю вдо́ма'),
    them('Така́ га́рна пого́да! Ході́мо гуля́ти!', 'Está um tempo tão bom! Vamos passear!'),
    pick('Pergunte se não está frio lá fora.', 'А на ву́лиці не хо́лодно?', 'А на ву́лиці не те́пло?', 'А на ву́лиці нема́є со́нця?'),
    them('Ні, те́пло, со́нце сві́тить. Куди́ хо́чеш?', 'Não, está quente, o sol brilha. Aonde queres ir?'),
    write('Diga que quer ir ao mar.', 'Я хо́чу на мо́ре', 'На мо́ре', 'До мо́ря', 'Хо́чу на мо́ре', 'Я хо́чу до мо́ря'),
    them('Кла́сно! А ти вмі́єш пла́вати?', 'Que fixe! E sabes nadar?'),
    pick('Diga que sim, mas que o mar está frio.', 'Так, але́ мо́ре холо́дне.', 'Так, але́ мо́ре те́пле.', 'Ні, але́ мо́ре холо́дне.'),
    them('Нічо́го, про́сто посидимо́ в кафе́.', 'Não faz mal, sentamo-nos só no café.'),
    write('Concorde.', 'Дава́й', 'До́бре', 'До́бре, дава́й', 'Чудо́во', 'Так, дава́й', 'Гара́зд', 'Так', 'Ході́мо'),
  ],
}
