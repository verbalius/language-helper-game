import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(23)

export const b23: Block = {
  id: 23,
  level: 5,
  title: 'Надії та сумніви',
  words: [
    word('sonho', 'noun', 'o sonho', 'мрія; сон', 'O meu sonho é viver aqui.', 'Моя мрія – жити тут.'),
    word('talvez', 'adv', 'talvez', 'можливо, може', 'Talvez ele venha.', 'Може, він прийде.', { note: 'Після *talvez* потрібен суб’юнктив. А після *se calhar* – ні.' }),
    word('acreditar', 'verb', 'acreditar', 'вірити', 'Não acredito que seja verdade.', 'Не вірю, що це правда.', { alts: ['acreditar em'] }),
    word('sorte', 'noun', 'a sorte', 'удача', 'Tens muita sorte!', 'Тобі дуже щастить!'),
    word('impossivel', 'adj', 'impossível', 'неможливий', 'Nada é impossível.', 'Немає нічого неможливого.'),

    word('esperanca', 'noun', 'a esperança', 'надія', 'Ainda tenho esperança.', 'Я ще маю надію.'),
    word('futuro', 'noun', 'o futuro', 'майбутнє', 'Ninguém conhece o futuro.', 'Ніхто не знає майбутнього.'),
    word('conseguir', 'verb', 'conseguir', 'спромогтися, зуміти', 'Espero que consigas!', 'Сподіваюся, тобі вдасться!'),
    word('duvidar', 'verb', 'duvidar', 'сумніватися', 'Duvido que ele saiba.', 'Сумніваюся, що він знає.'),
    word('provavel', 'adj', 'provável', 'імовірний', 'É provável que chova.', 'Імовірно, буде дощ.'),

    word('emprego', 'noun', 'o emprego', 'робота, посада', 'Encontrei um emprego melhor.', 'Я знайшов кращу роботу.'),
    word('oxala', 'adv', 'oxalá', 'аби ж то, хоч би', 'Oxalá não chova!', 'Хоч би не було дощу!', { note: 'Від арабського «дасть Бог». Завжди із суб’юнктивом.' }),
    word('sonhar', 'verb', 'sonhar', 'мріяти; бачити уві сні', 'Sonhei contigo.', 'Ти мені наснився.', { alts: ['sonhar com'] }),
    word('desejar', 'verb', 'desejar', 'бажати', 'Desejo-te toda a sorte do mundo.', 'Бажаю тобі всієї удачі на світі.'),
    word('confiante', 'adj', 'confiante', 'упевнений (що все буде добре)', 'Estou confiante no resultado.', 'Я впевнений у результаті.'),

    word('desejo', 'noun', 'o desejo', 'бажання', 'Pede um desejo!', 'Загадай бажання!'),
    word('milagre', 'noun', 'o milagre', 'диво', 'Só um milagre nos salva.', 'Нас урятує тільки диво.'),
    word('crer', 'verb', 'crer', 'вірити, гадати', 'Creio que sim.', 'Гадаю, що так.'),
    word('incerto', 'adj', 'incerto', 'непевний', 'O futuro é incerto.', 'Майбутнє непевне.', { alts: ['incerta'] }),
    word('mesmo-assim', 'adv', 'mesmo assim', 'усе одно, попри це', 'Mesmo assim, vou tentar.', 'Усе одно спробую.'),
  ],
  phrases: [
    phrase('bem', 'Espero bem que sim!', 'Дуже на це сподіваюся!', '– Vais passar no exame? – Espero bem que sim!', '– Складеш іспит? – Дуже на це сподіваюся!'),
    phrase('correr', 'Vai correr tudo bem.', 'Усе буде добре.', 'Respira fundo, vai correr tudo bem.', 'Дихай глибше, усе буде добре.'),
    phrase('deus', 'Se Deus quiser!', 'Як Бог дасть!', 'No próximo ano compramos casa, se Deus quiser!', 'Наступного року купимо дім, як Бог дасть!'),
    phrase('dedos', 'Estou a fazer figas.', 'Тримаю кулачки.', 'A entrevista é hoje? Estou a fazer figas!', 'Співбесіда сьогодні? Тримаю кулачки!'),
  ],
  saying: saying('esperanca', 'A esperança é a última a morrer.', 'Надія помирає останньою.', 'Ainda faltam dez minutos de jogo. A esperança é a última a morrer.', 'Ще десять хвилин матчу. Надія помирає останньою.'),
  slang: [
    slang('lixe', 'rude', 'Que se lixe!', 'Та пішло воно!', 'Que se lixe, vou tentar!', 'Та пішло воно, спробую!'),
    slang('fodido', 'vulgar', 'estar fodido', 'бути в дупі, мати повний капець', 'Se perco este emprego, estou fodido.', 'Якщо втрачу цю роботу, мені капець.', { note: 'Дуже груба лайка. Розуміти варто, а казати – лише серед близьких друзів. М’якше: *estar lixado*, чемно: *estar em apuros*.', alts: ['estar fodida'] }),
  ],
  grammar: {
    title: 'Суб’юнктив: quero que, espero que, talvez',
    tense: 'presentSubjunctive',
    verbs: ['vir', 'poder', 'saber', 'conseguir', 'dar'],
    body: [
      'Коли один хоче, щоб щось зробив інший, потрібен *que* + суб’юнктив: *Quero que venhas.* – «Хочу, щоб ти прийшов».',
      'Якщо людина та сама, досить інфінітива: *Quero vir.* – «Хочу прийти».',
      'Ті самі правила для *espero que, prefiro que, duvido que, não acho que, tenho medo que*.',
      '*Talvez* та *oxalá* – завжди із суб’юнктивом: *Talvez chova. Oxalá tenhas razão.*',
      'Але *acho que, sei que, é verdade que* – це факти, тому звичайний час: *Acho que ele vem.* Порівняйте: *Não acho que ele venha.*',
    ],
    gaps: [
      gap(1, 'Quero que tu ___ comigo.', 'venhas', 'Хочу, щоб ти пішов зі мною.', 'vir'),
      gap(2, 'Espero que vocês ___ bem.', 'estejam', 'Сподіваюся, у вас усе добре.', 'estar'),
      gap(3, 'Talvez eu ___ um emprego novo.', 'consiga', 'Може, мені вдасться знайти нову роботу.', 'conseguir', ['arranje', 'encontre']),
      gap(4, 'Duvido que ele ___ a resposta.', 'saiba', 'Сумніваюся, що він знає відповідь.', 'saber'),
      gap(5, 'Acho que ela ___ amanhã.', 'vem', 'Думаю, вона прийде завтра.', 'vir', ['virá']),
      gap(6, 'Oxalá não ___ no sábado!', 'chova', 'Хоч би в суботу не було дощу!', 'chover'),
      gap(7, 'Eu quero ___ médico.', 'ser', 'Я хочу бути лікарем.', 'ser'),
      gap(8, 'A mãe quer que nós ___ cedo.', 'voltemos', 'Мама хоче, щоб ми повернулися рано.', 'voltar'),
      gap(9, 'Não acho que isso ___ possível.', 'seja', 'Не думаю, що це можливо.', 'ser'),
      gap(10, 'Espero que o chefe me ___ um aumento.', 'dê', 'Сподіваюся, начальник дасть мені підвищення.', 'dar'),
      gap(11, 'Prefiro que tu ___ em casa.', 'fiques', 'Краще б ти залишився вдома.', 'ficar'),
      gap(12, 'Talvez eles não ___ vir.', 'possam', 'Може, вони не зможуть прийти.', 'poder'),
    ],
  },
  conversation: [
    them('Então, essa entrevista de emprego? Estás confiante?', 'Ну що там співбесіда? Ти впевнений у собі?'),
    pick('Скажіть, що сумніваєтеся, що вас візьмуть.', 'Duvido que me escolham.', 'Duvido que me escolhem.', 'Duvido que me escolher.'),
    them('Que disparate! Tens muita experiência.', 'Що за дурниці! У тебе великий досвід.'),
    write('Скажіть: сподіваюся, що ти маєш рацію.', 'Espero que tenhas razão', 'Oxalá tenhas razão', 'Espero bem que tenhas razão', 'Obrigado, espero que tenhas razão', 'Obrigada, espero que tenhas razão'),
    them('Claro que tenho! E o que queres fazer depois?', 'Звісно, маю! А що хочеш робити далі?'),
    pick('Скажіть, що ваша мрія – відкрити кафе.', 'O meu sonho é abrir um café.', 'O meu milagre é abra um café.', 'O meu sonho é que eu abro um café.'),
    them('Talvez consigas daqui a uns anos!', 'Може, за кілька років тобі вдасться!'),
    write('Скажіть: як Бог дасть!', 'Se Deus quiser', 'Oxalá', 'Oxalá! Se Deus quiser', 'Espero bem que sim', 'Espero que sim'),
    them('Vou fazer figas. Queres que eu te ajude a treinar?', 'Триматиму кулачки. Хочеш, допоможу тобі підготуватися?'),
    pick('Скажіть, що хочете, щоб друг ставив запитання.', 'Quero! Quero que me faças perguntas.', 'Quero! Quero que me fazes perguntas.', 'Quero! Quero que me fizeste perguntas.'),
  ],
}
