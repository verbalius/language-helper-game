import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(18)

export const b18: Block = {
  id: 18,
  level: 4,
  title: 'Як пройти',
  words: [
    word('esquina', 'noun', 'a esquina', 'ріг (вулиці)', 'A farmácia fica na esquina.', 'Аптека на розі.'),
    word('virar', 'verb', 'virar', 'повертати', 'Vira na segunda rua.', 'Поверни на другій вулиці.'),
    word('direita', 'adv', 'à direita', 'праворуч', 'O banco fica à direita.', 'Банк праворуч.'),
    word('esquerda', 'adv', 'à esquerda', 'ліворуч', 'Depois vira à esquerda.', 'Потім поверни ліворуч.'),
    word('perdido', 'adj', 'perdido', 'загублений, той, що заблукав', 'Acho que estamos perdidos.', 'Здається, ми заблукали.', { alts: ['perdida'] }),

    word('rotunda', 'noun', 'a rotunda', 'кругове перехрестя, кільце', 'Na rotunda, sai na terceira.', 'На кільці з’їдь на третьому виїзді.'),
    word('semaforo', 'noun', 'o semáforo', 'світлофор', 'Para no semáforo!', 'Зупинися на світлофорі!', { alts: ['os semáforos'] }),
    word('seguir', 'verb', 'seguir', 'іти далі, слідувати', 'Segue esta rua até ao fim.', 'Іди цією вулицею до кінця.'),
    word('frente', 'adv', 'sempre em frente', 'весь час прямо', 'É sempre em frente.', 'Це весь час прямо.'),
    word('seguinte', 'adj', 'seguinte', 'наступний', 'Entra na rua seguinte.', 'Зверни на наступну вулицю.'),

    word('ponte', 'noun', 'a ponte', 'міст', 'A ponte é muito antiga.', 'Міст дуже старий.'),
    word('atravessar', 'verb', 'atravessar', 'переходити (через)', 'Atravessa a ponte a pé.', 'Перейди міст пішки.'),
    word('subir', 'verb', 'subir', 'підніматися', 'Sobe estas escadas.', 'Піднімися цими сходами.'),
    word('descer', 'verb', 'descer', 'спускатися', 'Desce até ao rio.', 'Спустися до річки.'),
    word('ingreme', 'adj', 'íngreme', 'крутий (про схил)', 'A rua é muito íngreme.', 'Вулиця дуже крута.'),

    word('passadeira', 'noun', 'a passadeira', 'пішохідний перехід', 'Atravessa na passadeira.', 'Переходь на пішохідному переході.'),
    word('cruzamento', 'noun', 'o cruzamento', 'перехрестя', 'Cuidado no cruzamento!', 'Обережно на перехресті!'),
    word('mapa', 'noun', 'o mapa', 'карта', 'Segundo o mapa, é aqui.', 'Згідно з картою, це тут.', { note: 'Чоловічий рід, хоч і на *-a*: *o mapa*.' }),
    word('estacionar', 'verb', 'estacionar', 'паркуватися', 'Não há onde estacionar.', 'Немає де припаркуватися.'),
    word('estreito', 'adj', 'estreito', 'вузький', 'As ruas do centro são estreitas.', 'Вулиці в центрі вузькі.', { alts: ['estreita'] }),
  ],
  phrases: [
    phrase('perdido', 'Pode indicar-me o caminho?', 'Можете показати мені дорогу?', 'Desculpe, pode indicar-me o caminho para a praia?', 'Перепрошую, можете показати мені дорогу до пляжу?'),
    phrase('a-pe', 'Fica a cinco minutos a pé.', 'Це п’ять хвилин пішки.', 'Não precisas de carro, fica a cinco minutos a pé.', 'Машина не потрібна, це п’ять хвилин пішки.', { alts: ['São cinco minutos a pé'] }),
    phrase('enganar', 'Não tem nada que enganar.', 'Тут не заблукаєш.', 'É sempre em frente, não tem nada que enganar.', 'Весь час прямо, тут не заблукаєш.'),
    phrase('para-onde', 'Vou no caminho certo?', 'Я правильно йду?', 'Para a estação, vou no caminho certo?', 'До вокзалу я правильно йду?'),
  ],
  saying: saying('devagar', 'Devagar se vai ao longe.', 'Тихіше їдеш – далі будеш.', 'Não corras tanto. Devagar se vai ao longe.', 'Не жени так. Тихіше їдеш – далі будеш.'),
  slang: [
    slang('cascos', 'friendly', 'em cascos de rolha', 'у чорта на куличках', 'Ele mora em cascos de rolha.', 'Він живе в чорта на куличках.', { note: 'Також кажуть *no cu de Judas*, але це грубіше.' }),
    slang('sola', 'friendly', 'dar à sola', 'накивати п’ятами', 'Vem aí a polícia, vamos dar à sola!', 'Поліція йде, накиваймо п’ятами!'),
  ],
  grammar: {
    title: 'Наказовий спосіб: tu',
    verbs: [],
    body: [
      'Щоб дати вказівку другові, візьміть форму *ele* теперішнього часу: *ele vira → Vira!*, *ele segue → Segue!*, *ele abre → Abre!*',
      'Окремо запам’ятайте лише *sê* (від *ser*): *Sê simpático!* Решта, як-от *diz, faz, traz, vai, vem, põe, tem*, діє за правилом.',
      'Займенник стоїть після дієслова: *Diz-me! Senta-te! Ajuda-me!*',
      '*Vá lá!* – «Ну давай!», а *Anda cá!* – «Іди сюди!» (частіше, ніж *Vem cá!*).',
      'Щоб пом’якшити, додайте *se faz favor* або *lá*: *Diz lá!* – «Ну кажи!»',
    ],
    gaps: [
      gap(1, '___ à direita na esquina.', 'Vira', 'Поверни праворуч на розі.', 'virar'),
      gap(2, '___ sempre em frente.', 'Segue', 'Іди весь час прямо.', 'seguir', ['Vai']),
      gap(3, '___ a rua na passadeira.', 'Atravessa', 'Перейди вулицю на переході.', 'atravessar'),
      gap(4, '___ as escadas até ao fim.', 'Sobe', 'Піднімися сходами до кінця.', 'subir'),
      gap(5, '___-me onde estás.', 'Diz', 'Скажи мені, де ти.', 'dizer'),
      gap(6, '___ cuidado com os carros!', 'Tem', 'Обережно з машинами!', 'ter'),
      gap(7, '___ o casaco, está frio.', 'Traz', 'Принеси куртку, холодно.', 'trazer'),
      gap(8, '___ paciente com ele.', 'Sê', 'Будь терплячим із ним.', 'ser'),
      gap(9, '___-te aqui ao meu lado.', 'Senta', 'Сядь тут біля мене.', 'sentar'),
      gap(10, '___ a mala no carro.', 'Põe', 'Поклади валізу в машину.', 'pôr'),
      gap(11, '___ até ao rio.', 'Desce', 'Спустися до річки.', 'descer', ['Vai']),
      gap(12, '___ um favor à tua irmã.', 'Faz', 'Зроби послугу своїй сестрі.', 'fazer'),
    ],
  },
  conversation: [
    them('Estou? Onde é que tu estás?', 'Алло? Де ти?'),
    write('Скажіть, що, здається, заблукали.', 'Acho que estou perdido', 'Acho que estou perdida', 'Estou perdido', 'Estou perdida', 'Acho que me perdi', 'Não sei, acho que estou perdido', 'Não sei, acho que estou perdida'),
    them('Diz-me o que vês à tua volta.', 'Скажи мені, що бачиш навколо.'),
    pick('Скажіть, що бачите міст і світлофор.', 'Vejo uma ponte e um semáforo.', 'Vejo uma ponta e uma sogra.', 'Vês uma ponte e um semáforo.'),
    them('Ótimo! Não atravesses a ponte. Vira à esquerda no semáforo.', 'Чудово! Міст не переходь. Поверни ліворуч на світлофорі.'),
    write('Перепитайте: ліворуч, а потім?', 'À esquerda, e depois?', 'Viro à esquerda, e depois?', 'À esquerda. E depois?', 'Esquerda, e depois?', 'À esquerda e depois?'),
    them('Depois sobe a rua até à rotunda. É um bocado íngreme!', 'Потім піднімайся вулицею до кільця. Там трохи круто!'),
    pick('Спитайте, чи це далеко пішки.', 'Fica longe a pé?', 'Fica largo a pé?', 'Sobe longe a pé?'),
    them('Cinco minutos. O restaurante é na esquina, não tem nada que enganar.', 'П’ять хвилин. Ресторан на розі, не заблукаєш.'),
    pick('Попросіть почекати на вас і замовити щось.', 'Espera por mim e pede um fino!', 'Esperas por mim e pedes um fino ontem!', 'Espero por mim e peço-te um fino!'),
  ],
}
