import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(9)

export const b09: Block = {
  id: 9,
  level: 2,
  title: 'Saúde',
  words: [
    word('holova', 'noun', 'голова́', 'cabeça', 'У ме́не боли́ть голова́.', 'Dói-me a cabeça.'),
    word('ruka', 'noun', 'рука́', 'mão, braço', 'Дай мені́ ру́ку.', 'Dá-me a mão.'),
    word('noha', 'noun', 'нога́', 'pé, perna', 'Нога́ вже не боли́ть.', 'A perna já não dói.'),
    word('oko', 'noun', 'о́ко', 'olho', 'У не́ї зеле́ні о́чі.', 'Ela tem olhos verdes.', { note: 'O plural é *о́чі*.' }),
    word('zhyvit', 'noun', 'живі́т', 'barriga', 'У дити́ни боли́ть живі́т.', 'Dói a barriga à criança.'),

    word('zub', 'noun', 'зуб', 'dente', 'Цей зуб боли́ть уже́ ти́ждень.', 'Este dente dói há uma semana.'),
    word('sertse', 'noun', 'се́рце', 'coração', 'У не́ї до́бре се́рце.', 'Ela tem bom coração.'),
    word('zdorovia', 'noun', 'здоро́в’я', 'saúde', 'Як ва́ше здоро́в’я?', 'Como vai a saúde?'),
    word('likarnia', 'noun', 'ліка́рня', 'hospital', 'Бабу́ся в ліка́рні.', 'A avó está no hospital.'),
    word('liky', 'noun', 'лі́ки', 'medicamentos', 'Ці лі́ки допомага́ють.', 'Estes medicamentos ajudam.', { note: 'Só existe no plural.' }),

    word('temperatura', 'noun', 'температу́ра', 'febre, temperatura', 'У ме́не температу́ра.', 'Tenho febre.'),
    word('kashel', 'noun', 'ка́шель', 'tosse', 'У не́ї си́льний ка́шель.', 'Ela tem muita tosse.'),
    word('bolity', 'verb', 'болі́ти', 'doer', 'Що у вас боли́ть?', 'O que lhe dói?', { note: 'Usa-se só *боли́ть* e *боля́ть*. O corpo é o sujeito, como em português.' }),
    word('vidpochyvaty', 'verb', 'відпочива́ти', 'descansar', 'Тобі́ тре́ба відпочива́ти.', 'Tens de descansar.'),
    word('mohty', 'verb', 'могти́', 'poder, conseguir', 'Я не мо́жу спа́ти.', 'Não consigo dormir.'),

    word('treba', 'adv', 'тре́ба', 'é preciso', 'Мені́ тре́ба до лі́каря.', 'Preciso de ir ao médico.', { alts: ['потрі́бно'] }),
    word('khvoryi', 'adj', 'хво́рий', 'doente', 'Він сього́дні хво́рий.', 'Ele hoje está doente.', { alts: ['хво́ра', 'хво́ре'] }),
    word('zdorovyi', 'adj', 'здоро́вий', 'saudável', 'Я вже здоро́ва.', 'Já estou boa.', { alts: ['здоро́ва', 'здоро́ве'] }),
    word('pohano', 'adv', 'пога́но', 'mal', 'Мені́ пога́но.', 'Sinto-me mal.'),
    word('dobre', 'adv', 'до́бре', 'bem', 'Мені́ вже до́бре.', 'Já me sinto bem.'),
  ],
  phrases: [
    phrase('shcho-bolyt', 'У ме́не боли́ть го́рло.', 'Dói-me a garganta.', 'До́брий день. У ме́не боли́ть го́рло.', 'Bom dia. Dói-me a garganta.'),
    phrase('pohano-pochuvaius', 'Я пога́но почува́юся.', 'Não me sinto bem.', 'Я пога́но почува́юся, мені́ тре́ба додо́му.', 'Não me sinto bem, tenho de ir para casa.'),
    phrase('vyklychte', 'Ви́кличте швидку́!', 'Chame uma ambulância!', 'Йому́ пога́но! Ви́кличте швидку́!', 'Ele sente-se mal! Chame uma ambulância!', { note: '*Швидка́* é, à letra, «a rápida». O número é o 103 ou o 112.' }),
    phrase('oduzhui', 'Оду́жуй!', 'As melhoras!', 'Ти хво́рий? Оду́жуй!', 'Estás doente? As melhoras!', { note: 'Com respeito: *Оду́жуйте!*' }),
  ],
  saying: saying('zdorovyi', 'У здоро́вому ті́лі – здоро́вий дух.', 'Mente sã em corpo são.', 'Я бі́гаю щодня́. У здоро́вому ті́лі – здоро́вий дух!', 'Corro todos os dias. Mente sã em corpo são!'),
  slang: [
    slang('niiakyi', 'friendly', 'ніяки́й', 'de rastos', 'Сього́дні я зо́всім ніяки́й.', 'Hoje estou mesmo de rastos.', { note: 'Uma mulher diz *ніяка́*.' }),
    slang('zabei', 'friendly', 'Забе́й!', 'Esquece! Não ligues!', 'Забе́й, все бу́де до́бре.', 'Não ligues, vai correr tudo bem.'),
  ],
  grammar: {
    title: 'O dativo: a mim, a ti',
    body: [
      'O dativo indica a quem se dá, diz ou acontece algo: *Дай мені́ ру́ку.* – «Dá-me a mão.»',
      'Em ucraniano, muitas sensações dizem-se com o dativo: *Мені́ хо́лодно.* – «Tenho frio.» *Йому́ пога́но.* – «Ele sente-se mal.»',
      'A idade também: *Мені́ со́рок ро́ків.* – «Tenho quarenta anos.»',
      'A obrigação também: *Тобі́ тре́ба відпочива́ти.* – «Tens de descansar.»',
      'Nos nomes: masculinos em *-ові* ou *-у* (*бра́тові*), femininos em *-і* (*ма́мі, сестрі́*).',
      '*Могти́*: *мо́жу, мо́жеш, мо́же, мо́жемо, мо́жете, мо́жуть*.',
    ],
    tense: 'present',
    verbs: ['могти́'],
    tables: [{ title: 'A quem?', rows: [['a mim', 'мені́'], ['a ti', 'тобі́'], ['a ele', 'йому́'], ['a ela', 'їй'], ['a nós', 'нам'], ['ao senhor, a vocês', 'вам'], ['a eles', 'їм']] }],
    gaps: [
      gap(1, '___ хо́лодно.', 'Мені́', 'Tenho frio.', 'я'),
      gap(2, '___ тре́ба відпочива́ти.', 'Тобі́', 'Tens de descansar.', 'ти'),
      gap(3, '___ пога́но, він хво́рий.', 'Йому́', 'Ele sente-se mal, está doente.', 'він'),
      gap(4, '___ три́дцять ро́ків, вона́ лі́карка.', 'Їй', 'Ela tem trinta anos e é médica.', 'вона́'),
      gap(5, 'Па́не, ___ допомогти́?', 'вам', 'O senhor precisa de ajuda?', 'ви'),
      gap(6, 'Я пишу́ ___.', 'ма́мі', 'Estou a escrever à mãe.', 'ма́ма'),
      gap(7, 'Він допомага́є ___.', 'сестрі́', 'Ele ajuda a irmã.', 'сестра́'),
      gap(8, 'Я не ___ спа́ти.', 'мо́жу', 'Não consigo dormir.', 'могти́'),
      gap(9, 'Ти ___ мені́ допомогти́?', 'мо́жеш', 'Podes ajudar-me?', 'могти́'),
      gap(10, 'У ме́не ___ зуб.', 'боли́ть', 'Dói-me um dente.', 'болі́ти'),
    ],
  },
  conversation: [
    them('До́брий день! Що у вас боли́ть?', 'Bom dia! O que lhe dói?'),
    write('Diga que lhe dói a cabeça.', 'У ме́не боли́ть голова́', 'Голова́', 'Голова́ боли́ть', 'До́брий день, у ме́не боли́ть голова́', 'Мене́ боли́ть голова́'),
    them('А температу́ра є?', 'E tem febre?'),
    pick('Diga que sim e que tem tosse.', 'Так, є температу́ра і ка́шель.', 'Ні, але́ є ка́шель.', 'Так, але́ ка́шлю нема́є.'),
    them('Коли́ це почало́ся?', 'Quando começou?'),
    write('Diga que foi ontem.', 'Вчо́ра', 'Учо́ра', 'Це почало́ся вчо́ра', 'Почало́ся вчо́ра'),
    them('Вам тре́ба відпочива́ти. Ось лі́ки.', 'O senhor tem de descansar. Aqui estão os medicamentos.'),
    pick('Pergunte se pode trabalhar.', 'А я мо́жу працюва́ти?', 'А я мо́жеш працюва́ти?', 'А мені́ мо́жу працюва́ти?'),
    them('Ні, ти́ждень удо́ма. Оду́жуйте!', 'Não, uma semana em casa. As melhoras!'),
    write('Agradeça e despeça-se.', 'Дя́кую, до поба́чення', 'Дя́кую', 'До поба́чення', 'Ду́же дя́кую, до поба́чення'),
  ],
}
