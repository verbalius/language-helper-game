import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(20)

export const b20: Block = {
  id: 20,
  level: 4,
  title: 'Поради',
  words: [
    word('conselho', 'noun', 'o conselho', 'порада', 'Preciso de um conselho teu.', 'Мені потрібна твоя порада.'),
    word('dever', 'verb', 'dever', 'мати (щось зробити); бути винним', 'Devias falar com ela.', 'Тобі варто поговорити з нею.', { note: '*Devias* – м’яка порада, *deves* – сильніше. А *devo dez euros* – «я винен десять євро».' }),
    word('problema', 'noun', 'o problema', 'проблема', 'O problema é o dinheiro.', 'Проблема в грошах.', { note: 'Чоловічий рід: *o problema*.' }),
    word('facil', 'adj', 'fácil', 'легкий (нескладний)', 'Não vai ser fácil.', 'Буде нелегко.'),
    word('senao', 'other', 'senão', 'бо інакше', 'Despacha-te, senão perdes o comboio.', 'Поквапся, бо інакше спізнишся на поїзд.', { alts: ['se não'] }),

    word('solucao', 'noun', 'a solução', 'рішення, вихід', 'Há sempre uma solução.', 'Вихід є завжди.'),
    word('tentar', 'verb', 'tentar', 'намагатися', 'Tenta outra vez!', 'Спробуй ще раз!'),
    word('escolher', 'verb', 'escolher', 'вибирати', 'Eu escolheria o azul.', 'Я вибрав би синій.'),
    word('dificil', 'adj', 'difícil', 'важкий, складний', 'É uma decisão difícil.', 'Це важке рішення.'),
    word('sobretudo', 'adv', 'sobretudo', 'передусім, особливо', 'Descansa, sobretudo ao fim de semana.', 'Відпочивай, особливо на вихідних.'),

    word('escolha', 'noun', 'a escolha', 'вибір', 'Foi uma boa escolha.', 'Це був добрий вибір.'),
    word('erro', 'noun', 'o erro', 'помилка', 'Todos cometemos erros.', 'Усі ми робимо помилки.'),
    word('evitar', 'verb', 'evitar', 'уникати', 'Eu evitaria essa rua à noite.', 'Я уникав би тієї вулиці вночі.'),
    word('aconselhar', 'verb', 'aconselhar', 'радити', 'O que me aconselhas?', 'Що ти мені порадиш?'),
    word('util', 'adj', 'útil', 'корисний', 'Este livro é muito útil.', 'Ця книжка дуже корисна.'),

    word('risco', 'noun', 'o risco', 'ризик', 'Eu não correria esse risco.', 'Я не йшов би на такий ризик.'),
    word('experiencia', 'noun', 'a experiência', 'досвід', 'Falo por experiência.', 'Я кажу з досвіду.'),
    word('desistir', 'verb', 'desistir', 'здаватися, відмовлятися', 'Não desistas agora!', 'Не здавайся зараз!'),
    word('seguro', 'adj', 'seguro', 'безпечний; упевнений', 'Seria mais seguro esperar.', 'Безпечніше було б зачекати.', { alts: ['segura'], note: 'Як іменник *o seguro* – «страховка».' }),
    word('aos-poucos', 'adv', 'aos poucos', 'потроху, поступово', 'Aos poucos, tudo se resolve.', 'Поступово все владнається.', { alts: ['pouco a pouco'] }),
  ],
  phrases: [
    phrase('lugar', 'No teu lugar, eu esperava.', 'На твоєму місці я б зачекав.', 'Não compres já. No teu lugar, eu esperava.', 'Не купуй зараз. На твоєму місці я б зачекав.', { note: 'У розмові *esperava* часто замінює *esperaria*.', alts: ['No teu lugar, eu esperaria'] }),
    phrase('pena', 'Vale a pena!', 'Воно того варте!', 'É caro, mas vale a pena!', 'Це дорого, але воно того варте!'),
    phrase('cabeca', 'Pensa bem nisso.', 'Добре подумай.', 'É muito dinheiro. Pensa bem nisso.', 'Це великі гроші. Добре подумай.'),
    phrase('perder', 'Não tens nada a perder.', 'Тобі нема чого втрачати.', 'Pergunta-lhe! Não tens nada a perder.', 'Запитай його! Тобі нема чого втрачати.'),
  ],
  saying: saying('avisa', 'Quem te avisa teu amigo é.', 'Хто застерігає, той тобі друг.', 'Não confies nele. Quem te avisa teu amigo é.', 'Не довіряй йому. Хто застерігає, той тобі друг.'),
  slang: [
    slang('lata', 'friendly', 'ter lata', 'мати нахабство', 'Pediu-me dinheiro outra vez? É preciso ter lata!', 'Він знову просив у тебе грошей? Це ж яке треба мати нахабство!', { note: 'Також вигук: *Que lata!* – «Яке нахабство!»' }),
    slang('borrifar', 'rude', 'estar-se a borrifar', 'начхати (на щось)', 'Ele está-se a borrifar para os teus conselhos.', 'Йому начхати на твої поради.'),
  ],
  grammar: {
    title: 'Умовний спосіб: «я б зробив»',
    tense: 'conditional',
    verbs: ['falar', 'ser', 'fazer', 'dizer'],
    body: [
      'Українське «б» тут ховається в закінченні: *falaria* – «я б поговорив», *seria* – «було б».',
      'Закінчення *-ia, -ias, -ia, -íamos, -iam* додають до інфінітива. Винятки ті самі, що й у майбутньому: *faria, diria, traria*.',
      'Найчастіше так радять: *Eu falaria com o médico.* – «Я б поговорив з лікарем».',
      'У живій розмові його зазвичай замінює незавершений час: *Eu falava com o médico.* Розумійте обидва.',
      'Порада до друга – *devias* + інфінітив: *Devias descansar.* – «Тобі б відпочити».',
    ],
    gaps: [
      gap(1, 'Eu ___ com o médico.', 'falaria', 'Я б поговорив з лікарем.', 'falar', ['falava']),
      gap(2, '___ melhor esperar.', 'Seria', 'Краще було б зачекати.', 'ser', ['Era']),
      gap(3, 'Tu ___ descansar mais.', 'devias', 'Тобі варто більше відпочивати.', 'dever', ['deverias']),
      gap(4, 'O que é que tu ___ no meu lugar?', 'farias', 'Що б ти зробив на моєму місці?', 'fazer', ['fazias']),
      gap(5, 'Nós ___ outra casa.', 'escolheríamos', 'Ми б вибрали інший дім.', 'escolher', ['escolhíamos']),
      gap(6, 'Eu nunca ___ isso.', 'diria', 'Я б ніколи такого не сказав.', 'dizer', ['dizia']),
      gap(7, 'Eles ___ mais felizes no campo.', 'seriam', 'Вони були б щасливіші в селі.', 'ser', ['eram', 'estariam']),
      gap(8, 'Eu ___ de viver perto do mar.', 'gostaria', 'Я хотів би жити біля моря.', 'gostar', ['gostava']),
      gap(9, 'Com mais tempo, nós ___ a Itália.', 'iríamos', 'Мавши більше часу, ми поїхали б до Італії.', 'ir', ['íamos']),
      gap(10, 'A Rita ___ o vinho, de certeza.', 'traria', 'Ріта точно принесла б вино.', 'trazer', ['trazia']),
      gap(11, 'Tu ___ esse risco?', 'evitarias', 'Ти уникав би цього ризику?', 'evitar', ['evitavas']),
      gap(12, 'Vocês ___ ajudar-nos?', 'poderiam', 'Чи могли б ви нам допомогти?', 'poder', ['podiam']),
    ],
  },
  conversation: [
    them('Preciso de um conselho. Ofereceram-me trabalho no Porto.', 'Мені потрібна порада. Мені запропонували роботу в Порту.'),
    pick('Привітайте й спитайте, у чому проблема.', 'Parabéns! E qual é o problema?', 'Parabéns! E qual é o risco de bolo?', 'Parabéns! E quem é o conselho?'),
    them('É longe e tenho medo de cometer um erro.', 'Це далеко, і я боюся помилитися.'),
    write('Скажіть, що це важкий вибір.', 'É uma escolha difícil', 'É uma decisão difícil', 'Pois, é uma escolha difícil', 'Percebo, é uma escolha difícil', 'A escolha é difícil', 'É difícil escolher', 'Pois, é uma decisão difícil'),
    them('O que é que tu farias no meu lugar?', 'Що б ти зробив на моєму місці?'),
    pick('Скажіть, що ви б спробували: втрачати нічого.', 'Eu tentava. Não tens nada a perder.', 'Eu tentarei ontem. Não tens nada a perder.', 'Eu desistia. Tens nada a perder.'),
    them('E se não gostar?', 'А якщо не сподобається?'),
    write('Скажіть: вихід є завжди.', 'Há sempre uma solução', 'Há sempre solução', 'Há sempre outra solução', 'Existe sempre uma solução'),
    them('Tens razão. Mas tenho de decidir já?', 'Маєш рацію. Але мені треба вирішити зараз?'),
    pick('Порадьте добре подумати, але не зволікати.', 'Pensa bem nisso, mas não esperes muito.', 'Pensa bem nisso, mas não espera muito.', 'Pense bem nisso, mas não desistas esperar.'),
  ],
}
