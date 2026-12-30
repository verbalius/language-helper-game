import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(16)

export const b16: Block = {
  id: 16,
  level: 4,
  title: 'Плани',
  words: [
    word('plano', 'noun', 'o plano', 'план', 'Tens planos para sábado?', 'Маєш плани на суботу?'),
    word('ferias', 'noun', 'as férias', 'відпустка, канікули', 'Vou de férias em agosto.', 'Я йду у відпустку в серпні.', { note: 'Завжди у множині: *as férias foram curtas*.' }),
    word('decidir', 'verb', 'decidir', 'вирішувати', 'Ainda não decidimos.', 'Ми ще не вирішили.'),
    word('pronto', 'adj', 'pronto', 'готовий', 'Estás pronto para sair?', 'Ти готовий виходити?', { alts: ['pronta'], note: 'А *Pronto!* саме по собі – «Ну все», «Гаразд».' }),
    word('amanha', 'adv', 'depois de amanhã', 'післязавтра', 'O concerto é depois de amanhã.', 'Концерт післязавтра.'),

    word('reserva', 'noun', 'a reserva', 'бронювання', 'Tenho uma reserva em nome de Olena.', 'У мене бронювання на ім’я Олена.'),
    word('reservar', 'verb', 'reservar', 'бронювати', 'Vou reservar uma mesa.', 'Я забронюю столик.'),
    word('concerto', 'noun', 'o concerto', 'концерт', 'O concerto será ao ar livre.', 'Концерт буде просто неба.'),
    word('proximo', 'adj', 'próximo', 'наступний; близький', 'Na próxima semana estarei fora.', 'Наступного тижня мене не буде.', { alts: ['próxima'] }),
    word('em-breve', 'adv', 'em breve', 'незабаром', 'Até breve! Voltarei em breve.', 'До скорого! Я незабаром повернуся.'),

    word('encontro', 'noun', 'o encontro', 'зустріч; побачення', 'O encontro ficou para as nove.', 'Зустріч призначили на дев’яту.'),
    word('desmarcar', 'verb', 'desmarcar', 'скасовувати (зустріч)', 'Tive de desmarcar o jantar.', 'Мені довелося скасувати вечерю.'),
    word('adiar', 'verb', 'adiar', 'відкладати, переносити', 'Vamos adiar a viagem.', 'Ми перенесемо поїздку.'),
    word('marcado', 'adj', 'marcado', 'призначений', 'Está tudo marcado.', 'Усе призначено.', { alts: ['marcada'] }),
    word('de-certeza', 'adv', 'de certeza', 'напевно, точно', 'Eles vêm de certeza.', 'Вони точно прийдуть.', { alts: ['com certeza'] }),

    word('agenda', 'noun', 'a agenda', 'щоденник, розклад справ', 'Vou ver a minha agenda.', 'Я гляну у свій щоденник.'),
    word('surpresa', 'noun', 'a surpresa', 'несподіванка', 'Vai ser uma surpresa!', 'Це буде сюрприз!'),
    word('aproveitar', 'verb', 'aproveitar', 'користатися нагодою', 'Aproveita o bom tempo!', 'Користайся гарною погодою!'),
    word('aparecer', 'verb', 'aparecer', 'з’являтися, заходити', 'Aparece lá em casa no domingo!', 'Заходь до нас у неділю!'),
    word('perfeito', 'adj', 'perfeito', 'ідеальний', 'Às oito? Perfeito!', 'О восьмій? Ідеально!', { alts: ['perfeita'] }),
  ],
  phrases: [
    phrase('logo', 'O que vais fazer logo?', 'Що робитимеш увечері?', 'Olá! O que vais fazer logo?', 'Привіт! Що робитимеш увечері?', { alts: ['O que é que vais fazer logo'] }),
    phrase('apetece', 'Apetece-te ir ao cinema?', 'Хочеш піти в кіно?', 'Está a chover. Apetece-te ir ao cinema?', 'Йде дощ. Хочеш піти в кіно?', { note: '*Apetece-me* – «мені хочеться»: *Apetece-me um gelado.*' }),
    phrase('por-mim', 'Por mim, tudo bem.', 'Я не проти.', '– Às nove? – Por mim, tudo bem.', '– О дев’ятій? – Я не проти.'),
    phrase('proxima', 'Fica para a próxima.', 'Іншим разом.', 'Hoje não posso. Fica para a próxima.', 'Сьогодні не можу. Іншим разом.'),
  ],
  saying: saying('amanha', 'Não deixes para amanhã o que podes fazer hoje.', 'Не відкладай на завтра те, що можна зробити сьогодні.', 'Liga já ao médico! Não deixes para amanhã o que podes fazer hoje.', 'Подзвони лікареві зараз! Не відкладай на завтра те, що можна зробити сьогодні.'),
  slang: [
    slang('direta', 'friendly', 'fazer uma direta', 'не спати цілу ніч', 'Fiz uma direta para acabar o trabalho.', 'Я не спав цілу ніч, щоб закінчити роботу.'),
    slang('baldar-se', 'friendly', 'baldar-se', 'забити, злитися (не прийти)', 'O Tiago baldou-se ao jantar.', 'Тіагу злився з вечері.'),
  ],
  grammar: {
    title: 'Майбутнє: vou fazer і farei',
    tense: 'future',
    verbs: ['falar', 'ser', 'fazer', 'dizer', 'trazer'],
    body: [
      'У розмові майже завжди кажуть *ir* + інфінітив: *Vou ligar-te amanhã.* – «Я тобі завтра подзвоню».',
      'Для близьких планів досить і теперішнього часу: *Amanhã trabalho.*',
      'Простий майбутній час – офіційніший: новини, оголошення, обіцянки. *O concerto será às nove.*',
      'Закінчення додають до цілого інфінітива: *falar-ei, comer-ás, abrir-á*. Винятків лише три: *farei, direi, trarei*.',
      'Ще ним висловлюють здогад: *Onde estará o Rui?* – «Де ж це Руй?» *Serão dez horas.* – «Десь десята».',
    ],
    gaps: [
      gap(1, 'Amanhã eu ___ jantar fora.', 'vou', 'Завтра я вечерятиму не вдома.', 'ir'),
      gap(2, 'O que é que vocês ___ fazer no sábado?', 'vão', 'Що ви робитимете в суботу?', 'ir'),
      gap(3, 'O concerto ___ às nove da noite.', 'será', 'Концерт буде о дев’ятій вечора. (офіційно)', 'ser'),
      gap(4, 'Nós ___ aproveitar o sol.', 'vamos', 'Ми насолодимося сонцем.', 'ir'),
      gap(5, 'O presidente ___ amanhã.', 'falará', 'Президент виступить завтра. (офіційно)', 'falar'),
      gap(6, 'Eu ___ tudo para ajudar.', 'farei', 'Я зроблю все, щоб допомогти. (обіцянка)', 'fazer'),
      gap(7, 'Onde ___ a Marta a esta hora?', 'estará', 'Де ж це Марта о цій порі? (здогад)', 'estar'),
      gap(8, 'Tu vais ___ a mesa?', 'reservar', 'Ти забронюєш столик?', 'reservar'),
      gap(9, 'Nunca ___ esse segredo a ninguém.', 'direi', 'Я ніколи нікому не розповім цієї таємниці. (обіцянка)', 'dizer'),
      gap(10, 'As lojas ___ fechadas no feriado.', 'estarão', 'У свято крамниці будуть зачинені. (офіційно)', 'estar'),
      gap(11, 'Nós ___ em breve.', 'voltaremos', 'Ми незабаром повернемося. (офіційно)', 'voltar'),
      gap(12, 'Eles ___ boas notícias.', 'trarão', 'Вони принесуть добрі новини. (офіційно)', 'trazer'),
    ],
  },
  conversation: [
    them('Olá! O que vais fazer no sábado?', 'Привіт! Що робитимеш у суботу?'),
    write('Скажіть, що ще не маєте планів.', 'Ainda não tenho planos', 'Não tenho planos', 'Ainda não sei', 'Nada, ainda não tenho planos', 'Olá! Ainda não tenho planos', 'Não tenho planos ainda'),
    them('Há um concerto depois de amanhã. Apetece-te ir?', 'Післязавтра концерт. Хочеш піти?'),
    pick('Скажіть, що не проти, і запропонуйте забронювати столик.', 'Por mim, tudo bem! Vou reservar uma mesa para jantar.', 'Por mim, tudo bem! Fui reservar uma mesa para jantar.', 'Fica para a próxima! Vou reservar uma mesa para jantar.'),
    them('Boa! Mas o Tiago balda-se sempre…', 'Чудово! Але Тіагу завжди зливається…'),
    pick('Скажіть, що цього разу він точно прийде.', 'Desta vez ele aparece de certeza.', 'Desta vez ele apareceu em breve.', 'Desta vez ele desmarca de certeza.'),
    them('Então às oito no restaurante?', 'То о восьмій у ресторані?'),
    write('Погодьтеся: ідеально, усе призначено!', 'Perfeito, está marcado', 'Perfeito, está tudo marcado', 'Perfeito, está combinado', 'Perfeito! Está tudo combinado', 'Perfeito, combinado'),
    them('E se chover? É ao ar livre!', 'А якщо буде дощ? Це ж просто неба!'),
    pick('Скажіть, що тоді перенесете все на неділю.', 'Então adiamos tudo para domingo.', 'Então adiámos tudo para ontem.', 'Então aproveitamos tudo para domingo.'),
  ],
}
