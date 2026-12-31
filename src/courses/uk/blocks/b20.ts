import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(20)

export const b20: Block = {
  id: 20,
  level: 4,
  title: 'Conselhos',
  words: [
    word('porada', 'noun', 'пора́да', 'conselho', 'Дя́кую за пора́ду!', 'Obrigado pelo conselho!'),
    word('problema', 'noun', 'пробле́ма', 'problema', 'У ме́не вели́ка пробле́ма.', 'Tenho um grande problema.', { note: 'Em ucraniano é feminino.' }),
    word('rishennia', 'noun', 'рі́шення', 'decisão, solução', 'Це пра́вильне рі́шення.', 'É a decisão certa.'),
    word('pomylka', 'noun', 'поми́лка', 'erro', 'Це моя́ поми́лка.', 'O erro foi meu.'),
    word('mozhlyvist', 'noun', 'можли́вість', 'oportunidade, possibilidade', 'Це до́бра можли́вість!', 'É uma boa oportunidade!', { note: 'As palavras em *-ість* são femininas e correspondem às nossas em «-dade».' }),

    word('pravda', 'noun', 'пра́вда', 'verdade', 'Скажи́ мені́ пра́вду.', 'Diz-me a verdade.'),
    word('radyty', 'verb', 'ра́дити', 'aconselhar', 'Що ти мені́ ра́диш?', 'O que me aconselhas?'),
    word('vyrishyty', 'verb', 'ви́рішити', 'decidir, resolver', 'Я ще не ви́рішила.', 'Ainda não decidi.'),
    word('namahatysia', 'verb', 'намага́тися', 'tentar, esforçar-se', 'Я намага́юся зрозумі́ти.', 'Estou a tentar perceber.'),
    word('zminyty', 'verb', 'зміни́ти', 'mudar', 'Я хо́чу зміни́ти робо́ту.', 'Quero mudar de trabalho.'),

    word('pytaty', 'verb', 'пита́ти', 'perguntar', 'Не бі́йся пита́ти.', 'Não tenhas medo de perguntar.', { alts: ['запи́тувати'] }),
    word('boiatysia', 'verb', 'боя́тися', 'ter medo', 'Я бою́ся соба́к.', 'Tenho medo de cães.', { note: 'Pede genitivo.' }),
    word('yakby', 'other', 'якби́', 'se (hipótese)', 'Якби́ я знав, я б сказа́в.', 'Se eu soubesse, dizia.'),
    word('yakshcho', 'other', 'якщо́', 'se (condição real)', 'Якщо́ бу́де дощ, залиши́мося вдо́ма.', 'Se chover, ficamos em casa.'),
    word('krashche', 'adv', 'кра́ще', 'melhor', 'Кра́ще зателефону́й йому́.', 'É melhor telefonares-lhe.'),

    word('mozhlyvo', 'adv', 'можли́во', 'talvez', 'Можли́во, ти ма́єш ра́цію.', 'Talvez tenhas razão.'),
    word('spravdi', 'adv', 'спра́вді', 'mesmo, na verdade', 'Ти спра́вді так ду́маєш?', 'Achas mesmo isso?'),
    word('vazhlyvyi', 'adj', 'важли́вий', 'importante', 'Це ду́же важли́ве пита́ння.', 'É uma pergunta muito importante.', { alts: ['важли́ва', 'важли́ве'] }),
    word('pravylnyi', 'adj', 'пра́вильний', 'certo, correto', 'Це пра́вильна відпо́відь.', 'É a resposta certa.', { alts: ['пра́вильна', 'пра́вильне'] }),
    word('lehkyi', 'adj', 'легки́й', 'fácil, leve', 'Це легке́ пита́ння.', 'É uma pergunta fácil.', { alts: ['легка́', 'легке́'], note: 'O *г* lê-se aqui quase como *х*.' }),
  ],
  phrases: [
    phrase('na-tvoiemu-mistsi', 'На твоє́му мі́сці я б пішо́в.', 'No teu lugar, eu ia.', 'Чого́ ти чека́єш? На твоє́му мі́сці я б пішо́в.', 'De que estás à espera? No teu lugar, eu ia.'),
    phrase('maiesh-ratsiiu', 'Ти ма́єш ра́цію.', 'Tens razão.', 'Так, ти ма́єш ра́цію, це поми́лка.', 'Sim, tens razão, é um erro.'),
    phrase('shcho-robyty', 'Що мені́ роби́ти?', 'O que hei de fazer?', 'Я загуби́в па́спорт. Що мені́ роби́ти?', 'Perdi o passaporte. O que hei de fazer?'),
    phrase('mozhesh-poradyty', 'Мо́жеш щось пора́дити?', 'Podes aconselhar alguma coisa?', 'Я не зна́ю, що купи́ти. Мо́жеш щось пора́дити?', 'Não sei o que comprar. Podes aconselhar alguma coisa?'),
  ],
  saying: saying('na-pomylkakh', 'На помилка́х вча́ться.', 'É a errar que se aprende.', 'Нічо́го стра́шного! На помилка́х вча́ться.', 'Não faz mal! É a errar que se aprende.'),
  slang: [
    slang('kosiak', 'friendly', 'кося́к', 'asneira, barraca', 'Ви́бач, це мій кося́к.', 'Desculpa, a asneira foi minha.', { note: 'Também se usa para um charro. O contexto ajuda.' }),
    slang('bez-problem', 'friendly', 'без пробле́м', 'na boa, sem stress', 'Допомо́жеш? – Без пробле́м!', '– Ajudas-me? – Na boa!'),
  ],
  grammar: {
    title: 'Se eu fosse: якби́ e б',
    body: [
      'Para algo possível, use *якщо́* e o presente ou o futuro: *Якщо́ бу́де час, я прийду́.* – «Se houver tempo, vou.»',
      'Para algo imaginado, use *якби́* e o passado, com *б* ou *би* na outra parte: *Якби́ я мав час, я б прийшо́в.* – «Se tivesse tempo, ia.»',
      'O verbo está sempre no passado, por isso muda com o género: *я б хоті́в, я б хоті́ла*.',
      '*Б* vem depois de vogal e *би* depois de consoante: *я б пішо́в, він би пішо́в*.',
      'É também a forma educada de pedir: *Я хоті́ла б ка́ву.* – «Queria um café.»',
      'Para aconselhar: *На твоє́му мі́сці я б…* ou *Кра́ще* com o infinitivo ou o imperativo: *Кра́ще запита́ти. Кра́ще запита́й.*',
    ],
    tense: 'conditional',
    gaps: [
      gap(1, 'Я ___ б чай, будь ла́ска. (А́на)', 'хоті́ла', 'Queria um chá, por favor. (Ana)', 'хоті́ти'),
      gap(2, '___ бу́де дощ, ми залиши́мося вдо́ма.', 'Якщо́', 'Se chover, ficamos em casa.', 'se'),
      gap(3, '___ я був бага́тий, я б купи́в дім.', 'Якби́', 'Se fosse rico, comprava uma casa.', 'se'),
      gap(4, 'На твоє́му мі́сці я ___ пішо́в до лі́каря.', 'б', 'No teu lugar, eu ia ao médico.', 'б / би'),
      gap(5, 'Він ___ допомі́г, але́ не мо́же.', 'би', 'Ele ajudava, mas não pode.', 'б / би'),
      gap(6, 'Якби́ вона́ ___, вона́ б сказа́ла.', 'зна́ла', 'Se ela soubesse, dizia.', 'зна́ти'),
      gap(7, 'Якщо́ ти ___, я допоможу́.', 'хо́чеш', 'Se quiseres, eu ajudo.', 'хоті́ти'),
      gap(8, '___ запита́й у ньо́го.', 'Кра́ще', 'É melhor perguntares-lhe.', 'melhor'),
      gap(9, 'Якби́ ми ма́ли час, ми б ___ на мо́ре маши́ною.', 'пої́хали', 'Se tivéssemos tempo, íamos ao mar de carro.', 'пої́хати'),
      gap(10, 'Ти ___ ра́цію.', 'ма́єш', 'Tens razão.', 'ма́ти'),
    ],
  },
  conversation: [
    them('У ме́не пробле́ма. Мо́жеш щось пора́дити?', 'Tenho um problema. Podes dar-me um conselho?'),
    write('Pergunte o que aconteceu.', 'Що ста́лося', 'Звича́йно, що ста́лося', 'Так, що ста́лося', 'А що ста́лося'),
    them('Мені́ пропону́ють робо́ту в і́ншому мі́сті.', 'Oferecem-me um trabalho noutra cidade.'),
    pick('Pergunte se ela quer mudar de trabalho.', 'А ти хо́чеш зміни́ти робо́ту?', 'А ти хо́чеш зміни́ти ку́ртку?', 'А ти бої́шся соба́к?'),
    them('Хо́чу, але́ бою́ся.', 'Quero, mas tenho medo.'),
    pick('Diga que, no lugar dela, aceitava.', 'На твоє́му мі́сці я б пого́дився.', 'На моє́му мі́сці ти пого́дишся.', 'На твоє́му мі́сці я не був.'),
    them('Спра́вді? А якщо́ це поми́лка?', 'A sério? E se for um erro?'),
    write('Diga que é a errar que se aprende.', 'На помилка́х вча́ться', 'Нічо́го, на помилка́х вча́ться', 'Нічо́го! На помилка́х вча́ться'),
    them('Ма́буть, ти ма́єш ра́цію. Дя́кую!', 'Se calhar tens razão. Obrigada!'),
    write('Diga-lhe que não se preocupe.', 'Не хвилю́йся', 'Нема́є за що, не хвилю́йся', 'Не хвилю́йся, усе́ бу́де до́бре'),
  ],
}
