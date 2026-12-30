import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(2)

export const b02: Block = {
  id: 2,
  level: 1,
  title: 'Сусіди',
  words: [
    word('vizinho', 'noun', 'o vizinho', 'сусід', 'O meu vizinho é professor.', 'Мій сусід – учитель.'),
    word('andar', 'noun', 'o andar', 'поверх', 'Moro no terceiro andar.', 'Я живу на третьому поверсі.'),
    word('morar', 'verb', 'morar', 'мешкати, жити (десь)', 'A Rita mora ao lado.', 'Ріта живе поруч.', { alts: ['viver'] }),
    word('simpatico', 'adj', 'simpático', 'привітний, приємний', 'Os vizinhos são muito simpáticos.', 'Сусіди дуже привітні.', { alts: ['simpática'] }),
    word('perto', 'adv', 'perto', 'близько', 'O supermercado fica perto.', 'Супермаркет недалеко.'),

    word('predio', 'noun', 'o prédio', 'багатоповерховий будинок', 'O nosso prédio é antigo.', 'Наш будинок старий.'),
    word('chave', 'noun', 'a chave', 'ключ', 'A chave está na porta.', 'Ключ у дверях.'),
    word('ficar', 'verb', 'ficar', 'залишатися; ставати; бути розташованим', 'Hoje fico em casa.', 'Сьогодні я залишаюся вдома.'),
    word('conhecer', 'verb', 'conhecer', 'знати (людину, місце)', 'Conheces a vizinha do segundo andar?', 'Ти знаєш сусідку з другого поверху?', { note: 'Людей і місця *conhecemos*, а факти *sabemos*.' }),
    word('sossegado', 'adj', 'sossegado', 'спокійний, тихий (про місце)', 'Esta rua é muito sossegada.', 'Ця вулиця дуже тиха.', { alts: ['sossegada', 'tranquilo'] }),

    word('barulho', 'noun', 'o barulho', 'шум', 'Que barulho é este?', 'Що це за шум?'),
    word('barulhento', 'adj', 'barulhento', 'галасливий', 'As crianças são barulhentas.', 'Діти галасливі.', { alts: ['barulhenta'] }),
    word('elevador', 'noun', 'o elevador', 'ліфт', 'O elevador está avariado.', 'Ліфт зламаний.'),
    word('ajudar', 'verb', 'ajudar', 'допомагати', 'Ajudas a dona Rosa com as compras?', 'Допоможеш пані Розі з покупками?'),
    word('cedo', 'adv', 'cedo', 'рано', 'O senhor Manuel levanta-se cedo.', 'Пан Мануел встає рано.'),

    word('lixo', 'noun', 'o lixo', 'сміття', 'O lixo fica lá em baixo.', 'Сміття викидають унизу.'),
    word('calado', 'adj', 'calado', 'мовчазний', 'Hoje estás muito calado.', 'Ти сьогодні дуже мовчазний.', { alts: ['calada'] }),
    word('mudar', 'verb', 'mudar', 'змінювати; переїжджати', 'A Ana muda de casa este mês.', 'Ана цього місяця переїжджає.', { note: 'Коли щось змінюють на інше такого самого роду, кажуть *mudar de*: *mudar de casa*, *mudar de roupa*.', alts: ['mudar de'] }),
    word('emprestar', 'verb', 'emprestar', 'позичати (комусь)', 'Emprestas o escadote?', 'Позичиш драбину?'),
    word('ca', 'adv', 'cá', 'тут, у нас', 'Eles moram cá há dez anos.', 'Вони живуть тут десять років.', { alts: ['aqui'], note: '*Aqui* – це точне місце, а *cá* – ширше: «у нас тут».' }),
  ],
  phrases: [
    phrase('tudo-bem', 'Está tudo bem consigo?', 'У вас усе гаразд?', 'Bom dia, dona Rosa! Está tudo bem consigo?', 'Доброго ранку, пані Розо! У вас усе гаразд?', { note: '*Consigo* – «з вами», ввічливо. Другові скажіть *contigo*.' }),
    phrase('incomodo', 'Desculpe o incómodo.', 'Перепрошую за клопіт.', 'Desculpe o incómodo, a minha chave está aí?', 'Перепрошую за клопіт, мій ключ у вас?'),
    phrase('disponha', 'Sempre que precisar.', 'Звертайтеся, коли треба.', '– Muito obrigado! – Sempre que precisar.', '– Дуже дякую! – Звертайтеся.'),
    phrase('de-onde', 'És de cá?', 'Ти звідси?', 'És de cá ou estás de férias?', 'Ти звідси чи у відпустці?'),
  ],
  saying: saying('galinha', 'A galinha da vizinha é sempre melhor do que a minha.', 'У чужому городі трава завжди зеленіша.', 'Gostas do carro dele? A galinha da vizinha é sempre melhor do que a minha.', 'Подобається його машина? У чужому городі трава завжди зеленіша.', { note: 'Дослівно: «Сусідчина курка завжди краща за мою».' }),
  slang: [
    slang('pa', 'friendly', 'pá', 'друже; ну; слухай', 'Ó pá, não é nada!', 'Та ну, друже, пусте!', { note: 'Слово-паразит, яке чути всюди. Лише в невимушеній розмові.' }),
    slang('beira', 'friendly', 'à beira de', 'біля, поруч із', 'O café fica à beira da farmácia.', 'Кав’ярня поруч з аптекою.', { local: { standard: 'ao pé de' }, alts: ['ao pé de', 'ao lado de', 'perto de'] }),
  ],
  grammar: {
    title: 'Ser, estar чи ficar',
    tense: 'present',
    verbs: ['ser', 'estar', 'ficar'],
    body: [
      'В українській дієслово «бути» часто пропускають, а в португальській воно обов’язкове, ще й у трьох варіантах.',
      '*Ser* – те, чим хтось є: професія, походження, вдача, година. *A Ana é simpática. São três horas.*',
      '*Estar* – те, як або де хтось зараз: настрій, стан, тимчасове місце. *A Ana está cansada. Estou em casa.*',
      '*Ficar* – де розташоване те, що не рухається, а ще «залишатися» і «ставати». *O café fica perto. Fico contente!*',
      'Вибір змінює зміст: *Ele é calado* – він мовчазний за вдачею, *Ele está calado* – він зараз мовчить.',
    ],
    gaps: [
      gap(1, 'Eu ___ ucraniano.', 'sou', 'Я українець.', 'ser / estar'),
      gap(2, 'Tu ___ cansada?', 'estás', 'Ти втомлена?', 'ser / estar'),
      gap(3, 'O correio ___ ao lado do banco.', 'fica', 'Пошта поруч із банком.', 'ficar', ['é', 'está']),
      gap(4, 'Nós ___ vizinhos.', 'somos', 'Ми сусіди.', 'ser / estar'),
      gap(5, 'Os vizinhos ___ em casa.', 'estão', 'Сусіди вдома.', 'ser / estar'),
      gap(6, 'Tu ___ de cá?', 'és', 'Ти звідси?', 'ser / estar'),
      gap(7, 'Hoje eu ___ em casa.', 'fico', 'Сьогодні я залишаюся вдома.', 'ficar', ['estou']),
      gap(8, 'A sopa ainda ___ quente.', 'está', 'Суп ще гарячий.', 'ser / estar'),
      gap(9, 'Elas ___ professoras.', 'são', 'Вони вчительки.', 'ser / estar'),
      gap(10, 'Nós ___ no elevador.', 'estamos', 'Ми в ліфті.', 'ser / estar'),
      gap(11, 'O senhor António ___ muito simpático.', 'é', 'Пан Антоніу дуже привітний.', 'ser / estar'),
      gap(12, 'As crianças ___ contentes com o presente.', 'ficam', 'Діти радіють подарунку (стають радими).', 'ficar', ['estão']),
    ],
  },
  conversation: [
    them('Bom dia! É o novo vizinho do terceiro andar?', 'Добрий день! Ви новий мешканець третього поверху?'),
    pick('Підтвердьте й скажіть, що ви з України.', 'Sou, sim. Sou da Ucrânia.', 'Estou, sim. Estou da Ucrânia.', 'Fico, sim. Fico da Ucrânia.'),
    them('Bem-vindo! Eu sou a Rosa. Gosta do prédio?', 'Ласкаво просимо! Я Роза. Вам подобається будинок?'),
    write('Скажіть: так, він дуже тихий.', 'Sim, é muito sossegado', 'Gosto, é muito sossegado', 'É muito sossegado', 'Sim, é muito tranquilo', 'Sim, muito sossegado'),
    them('Pois é. Só o elevador é que está avariado…', 'Авжеж. От тільки ліфт зламаний…'),
    pick('Запропонуйте допомогти з покупками.', 'Ajudo a senhora com as compras!', 'Ajudas a senhora com as compras!', 'Ajuda a senhora com as compras!'),
    them('Que simpatia! E o lixo, já sabe onde fica?', 'Які ви люб’язні! А куди виносити сміття, вже знаєте?'),
    write('Перепитайте: сміття внизу?', 'O lixo fica lá em baixo?', 'Fica lá em baixo?', 'O lixo fica em baixo?', 'O lixo é lá em baixo?', 'O lixo está lá em baixo?'),
    them('Isso mesmo. Muito obrigada pela ajuda!', 'Саме так. Дуже дякую за допомогу!'),
    pick('Відповідайте: «Звертайтеся, коли треба».', 'Sempre que precisar.', 'Desculpe o incómodo.', 'Está tudo bem consigo?'),
  ],
}
