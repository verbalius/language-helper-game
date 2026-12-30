import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(6)

export const b06: Block = {
  id: 6,
  level: 2,
  title: 'Ontem',
  words: [
    word('vchora', 'adv', 'вчо́ра', 'ontem', 'Вчо́ра я був удо́ма.', 'Ontem estive em casa.', { alts: ['учо́ра'] }),
    word('sohodni', 'adv', 'сього́дні', 'hoje', 'Сього́дні неді́ля.', 'Hoje é domingo.'),
    word('ranok', 'noun', 'ра́нок', 'manhã', 'До́брий ра́нок!', 'Bom dia!', { note: '«De manhã» é *вра́нці*.' }),
    word('vechir', 'noun', 'ве́чір', 'noite, fim da tarde', 'До́брий ве́чір!', 'Boa noite!', { note: 'Vai das seis da tarde até à hora de deitar. «À noite» é *уве́чері*.' }),
    word('nich', 'noun', 'ніч', 'noite', 'Ніч була́ ти́ха.', 'A noite foi calma.', { note: 'É a parte em que se dorme. Termina em consoante, mas é feminino.' }),

    word('den', 'noun', 'день', 'dia', 'Це був до́брий день.', 'Foi um bom dia.'),
    word('tyzhden', 'noun', 'ти́ждень', 'semana', 'Ми були́ там ти́ждень.', 'Estivemos lá uma semana.'),
    word('chas', 'noun', 'час', 'tempo', 'У ме́не нема́є ча́су.', 'Não tenho tempo.', { note: 'É o tempo do relógio. O tempo que faz é *пого́да*.' }),
    word('hodyna', 'noun', 'годи́на', 'hora', 'Котра́ годи́на?', 'Que horas são?'),
    word('khvylyna', 'noun', 'хвили́на', 'minuto', 'Одну́ хвили́ну, будь ла́ска!', 'Um minuto, por favor!'),

    word('buty', 'verb', 'бу́ти', 'ser, estar', 'Де ти була́?', 'Onde estiveste?'),
    word('robyty', 'verb', 'роби́ти', 'fazer', 'Що ти роби́в учо́ра?', 'O que fizeste ontem?'),
    word('bachyty', 'verb', 'ба́чити', 'ver', 'Я ба́чила твого́ бра́та.', 'Vi o teu irmão.'),
    word('hovoryty', 'verb', 'говори́ти', 'falar', 'Ми до́вго говори́ли.', 'Falámos durante muito tempo.'),
    word('dumaty', 'verb', 'ду́мати', 'pensar', 'Я ду́мала про те́бе.', 'Pensei em ti.'),

    word('spaty', 'verb', 'спа́ти', 'dormir', 'Дити́на до́бре спала́.', 'A criança dormiu bem.'),
    word('chytaty', 'verb', 'чита́ти', 'ler', 'Уве́чері я чита́в.', 'À noite estive a ler.'),
    word('dyvytysia', 'verb', 'диви́тися', 'ver, olhar', 'Ми диви́лися фільм.', 'Vimos um filme.'),
    word('potim', 'adv', 'по́тім', 'depois', 'По́тім ми пили́ чай.', 'Depois bebemos chá.'),
    word('vzhe', 'adv', 'вже', 'já', 'Я вже чита́ла це.', 'Já li isto.', { alts: ['уже́'] }),
  ],
  phrases: [
    phrase('shcho-robyv', 'Що ти роби́в учо́ра?', 'O que fizeste ontem?', 'Що ти роби́в учо́ра? – Нічо́го.', '– O que fizeste ontem? – Nada.', { note: 'A uma mulher pergunta-se *Що ти роби́ла?*' }),
    phrase('davno', 'Давно́ не ба́чилися!', 'Há quanto tempo!', 'О, приві́т! Давно́ не ба́чилися!', 'Olá! Há quanto tempo!'),
    phrase('kotra-hodyna', 'Котра́ годи́на?', 'Que horas são?', 'Котра́ годи́на? – Дру́га.', '– Que horas são? – Duas.', { note: 'Responde-se «a segunda»: *дру́га*, *тре́тя*, *п’я́та*.' }),
    phrase('na-dobranich', 'На добра́ніч!', 'Boa noite! (ao deitar)', 'Я йду спа́ти. На добра́ніч!', 'Vou dormir. Boa noite!'),
  ],
  saying: saying('ranok', 'Ра́нок від ве́чора мудрі́ший.', 'A noite é boa conselheira.', 'Не ду́май про це за́раз. Ра́нок від ве́чора мудрі́ший.', 'Não penses nisso agora. A noite é boa conselheira.', { note: 'À letra: «A manhã é mais sábia do que a noite».' }),
  slang: [
    slang('tusuvatysia', 'friendly', 'тусува́тися', 'sair, curtir', 'Вчо́ра ми тусува́лися в це́нтрі.', 'Ontem andámos a curtir no centro.'),
    slang('zhest', 'friendly', 'Жесть!', 'Que cena! Que horror!', 'Я спав дві годи́ни. – Жесть!', '– Dormi duas horas. – Que horror!', { note: 'À letra: «lata». Diz-se de coisas más e, às vezes, de coisas incríveis.' }),
  ],
  grammar: {
    title: 'O passado',
    body: [
      'O passado é fácil: tire *-ти* e junte *-в*, *-ла*, *-ло* ou *-ли*. *Чита́ти: чита́в, чита́ла, чита́ло, чита́ли.*',
      'A forma depende do género e do número do sujeito, não da pessoa: um homem diz *я чита́в*, uma mulher diz *я чита́ла*.',
      'No plural há uma só forma: *ми чита́ли, ви чита́ли, вони́ чита́ли*. Com *ви* de respeito também.',
      'No passado, o verbo «ser» já se diz: *Я був удо́ма.* – *Вона́ була́ тут.*',
      '*Іти́* é irregular: *ішо́в, ішла́, ішло́, ішли́*.',
      'Nos verbos em *-ся*, a terminação fica antes: *диви́вся, диви́лася, диви́лися*.',
    ],
    tense: 'past',
    verbs: ['бу́ти', 'чита́ти', 'диви́тися'],
    gaps: [
      gap(1, 'А́на вчо́ра ___ вдо́ма.', 'була́', 'A Ana esteve ontem em casa.', 'бу́ти'),
      gap(2, 'Брат ___ на робо́ті.', 'був', 'O meu irmão esteve no trabalho.', 'бу́ти'),
      gap(3, 'Ми ___ в це́нтрі.', 'були́', 'Estivemos no centro.', 'бу́ти'),
      gap(4, 'Ма́ма ___ ка́ву.', 'пила́', 'A mãe bebeu café.', 'пи́ти'),
      gap(5, 'Та́то ___ всю ніч.', 'спав', 'O pai dormiu toda a noite.', 'спа́ти'),
      gap(6, 'Вони́ ___ фільм.', 'диви́лися', 'Eles viram um filme.', 'диви́тися'),
      gap(7, 'Сестра́ ___ про це.', 'говори́ла', 'A minha irmã falou disso.', 'говори́ти'),
      gap(8, 'Діду́сь мене́ не ___.', 'ба́чив', 'O avô não me viu.', 'ба́чити'),
      gap(9, 'Марі́є, що ви ___?', 'роби́ли', 'Maria, o que fez?', 'роби́ти'),
      gap(10, 'Молоко́ ___ холо́дне.', 'було́', 'O leite estava frio.', 'бу́ти'),
    ],
  },
  conversation: [
    them('О, приві́т! Давно́ не ба́чилися!', 'Olá! Há quanto tempo!'),
    write('Cumprimente e pergunte como vai isso.', 'Приві́т! Як спра́ви', 'Приві́т, як ти', 'Як спра́ви', 'Приві́т! Як ти'),
    them('До́бре! Де ти була́ вчо́ра?', 'Bem! Onde estiveste ontem?'),
    pick('A Ana diz que esteve em casa.', 'Вчо́ра я була́ вдо́ма.', 'Вчо́ра я був удо́ма.', 'Вчо́ра ти була́ вдо́ма.'),
    them('А що ти роби́ла?', 'E o que fizeste?'),
    pick('Diga que leu e depois viu um filme.', 'Я чита́ла, а по́тім диви́лася фільм.', 'Я чита́ю, а по́тім диви́вся фільм.', 'Я спала́, а по́тім чита́ла.'),
    them('Кла́сно! А я був на робо́ті.', 'Que fixe! Eu estive no trabalho.'),
    write('Pergunte-lhe que horas são.', 'Котра́ годи́на', 'А котра́ годи́на', 'Котра́ за́раз годи́на'),
    them('Уже́ дев’я́та! Я йду спа́ти.', 'Já são nove! Vou dormir.'),
    write('Deseje-lhe boa noite.', 'На добра́ніч', 'Добра́ніч'),
  ],
}
