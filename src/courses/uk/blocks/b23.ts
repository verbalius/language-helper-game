import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(23)

export const b23: Block = {
  id: 23,
  level: 5,
  title: 'Sentimentos',
  words: [
    word('liubov', 'noun', 'любо́в', 'amor', 'Любо́в змі́нює люде́й.', 'O amor muda as pessoas.', { note: 'É feminino. A paixão romântica também se diz *коха́ння*.' }),
    word('radist', 'noun', 'ра́дість', 'alegria', 'Яка́ ра́дість тебе́ ба́чити!', 'Que alegria ver-te!'),
    word('strakh', 'noun', 'страх', 'medo', 'Страх – це норма́льно.', 'Ter medo é normal.'),
    word('sum', 'noun', 'сум', 'tristeza', 'У його́ оча́х був сум.', 'Havia tristeza nos olhos dele.'),
    word('dusha', 'noun', 'душа́', 'alma', 'Він співа́є від душі́.', 'Ele canta com alma.'),

    word('nadiia', 'noun', 'наді́я', 'esperança', 'Наді́я помира́є оста́нньою.', 'A esperança é a última a morrer.'),
    word('pochuttia', 'noun', 'почуття́', 'sentimento', 'Це га́рне почуття́.', 'É um bom sentimento.'),
    word('nastrii', 'noun', 'на́стрій', 'disposição, humor', 'У ме́не сього́дні до́брий на́стрій.', 'Hoje estou bem-disposto.'),
    word('stosunky', 'noun', 'стосу́нки', 'relação', 'У них до́брі стосу́нки.', 'Eles têm uma boa relação.', { note: 'Usa-se no plural.' }),
    word('kokhaty', 'verb', 'коха́ти', 'amar (alguém)', 'Я тебе́ коха́ю.', 'Amo-te.', { note: 'Só para o amor romântico. Pais e filhos dizem *люблю́*.' }),

    word('sumuvaty', 'verb', 'сумува́ти', 'ter saudades, estar triste', 'Я суму́ю за тобо́ю.', 'Tenho saudades tuas.', { note: 'É o mais próximo de «saudade». Pede *за* e instrumental.' }),
    word('radity', 'verb', 'раді́ти', 'alegrar-se', 'Ді́ти раді́ють сні́гу.', 'As crianças ficam contentes com a neve.'),
    word('plakaty', 'verb', 'пла́кати', 'chorar', 'Чому́ ти пла́чеш?', 'Porque choras?'),
    word('smiiatysia', 'verb', 'смія́тися', 'rir', 'Ми до́вго смія́лися.', 'Rimos durante muito tempo.'),
    word('serdytysia', 'verb', 'се́рдитися', 'zangar-se', 'Не се́рдься на ме́не!', 'Não te zangues comigo!'),

    word('spodivatysia', 'verb', 'сподіва́тися', 'esperar, ter esperança', 'Сподіва́юся, все бу́де до́бре.', 'Espero que corra tudo bem.'),
    word('mriiaty', 'verb', 'мрі́яти', 'sonhar', 'Вона́ мрі́є про мо́ре.', 'Ela sonha com o mar.'),
    word('vidchuvaty', 'verb', 'відчува́ти', 'sentir', 'Я відчува́ю, що щось не так.', 'Sinto que algo não está bem.'),
    word('shchaslyvyi', 'adj', 'щасли́вий', 'feliz', 'Я ду́же щасли́ва.', 'Estou muito feliz.', { alts: ['щасли́ва', 'щасли́ве'] }),
    word('zakokhanyi', 'adj', 'зако́ханий', 'apaixonado', 'Він зако́ханий у не́ї.', 'Ele está apaixonado por ela.', { alts: ['зако́хана', 'зако́хане'] }),
  ],
  phrases: [
    phrase('sumuiu', 'Я ду́же за тобо́ю суму́ю!', 'Tenho muitas saudades tuas!', 'Коли́ ти приї́деш? Я ду́же за тобо́ю суму́ю!', 'Quando vens? Tenho muitas saudades tuas!'),
    phrase('ya-radyi', 'Я ра́дий за те́бе!', 'Fico feliz por ti!', 'Нова́ робо́та? Я ра́дий за те́бе!', 'Um trabalho novo? Fico feliz por ti!', { note: 'Uma mulher diz *Я ра́да за те́бе!*' }),
    phrase('meni-shkoda', 'Мені́ ду́же шко́да.', 'Lamento muito.', 'Мій кіт заги́нув. – Мені́ ду́же шко́да.', '– O meu gato morreu. – Lamento muito.'),
    phrase('trymaisia', 'Трима́йся!', 'Força! Aguenta!', 'Я зна́ю, що тобі́ ва́жко. Трима́йся!', 'Sei que é difícil para ti. Força!'),
  ],
  saying: saying('sertsiu', 'Се́рцю не нака́жеш.', 'No coração ninguém manda.', 'Чому́ вона́ його́ лю́бить? – Се́рцю не нака́жеш.', '– Porque gosta ela dele? – No coração ninguém manda.'),
  slang: [
    slang('krash', 'friendly', 'краш', 'paixoneta', 'Це мій краш зі шко́ли.', 'É a minha paixoneta da escola.', { note: 'Vem do inglês «crush».' }),
    slang('besyty', 'rude', 'Мене́ це бі́сить!', 'Isto tira-me do sério!', 'Зно́ву нема́є інтерне́ту. Мене́ це бі́сить!', 'Outra vez sem Internet. Isto tira-me do sério!'),
  ],
  grammar: {
    title: 'Quero que venhas: щоб',
    body: [
      'Quando se quer que outra pessoa faça algo, use *щоб* e o verbo no passado: *Я хо́чу, щоб ти прийшо́в.* – «Quero que venhas.»',
      'É só a forma que é passada: o sentido é presente ou futuro, como no nosso conjuntivo.',
      'O verbo concorda com quem vai fazer a ação: *щоб вона́ прийшла́, щоб вони́ прийшли́*.',
      'Se o sujeito for o mesmo, usa-se o infinitivo: *Я прийшо́в, щоб допомогти́.*',
      'Use *щоб* depois de *хоті́ти, проси́ти, сказа́ти* (como pedido) e *тре́ба*.',
      'Depois de *сподіва́тися* e *ду́мати* usa-se *що*: *Сподіва́юся, що ти при́йдеш.*',
    ],
    tense: 'present',
    verbs: ['пла́кати', 'смія́тися'],
    gaps: [
      gap(1, 'Я хо́чу, ___ ти був щасли́вий.', 'щоб', 'Quero que sejas feliz.', 'que'),
      gap(2, 'Ма́ма хо́че, щоб я ___ додо́му. (Оле́г)', 'поверну́вся', 'A mãe quer que eu volte para casa. (Oleh)', 'поверну́тися'),
      gap(3, 'Він про́сить, щоб вона́ ___.', 'прийшла́', 'Ele pede que ela venha.', 'прийти́'),
      gap(4, 'Я подзвони́в, щоб ___ «дя́кую».', 'сказа́ти', 'Telefonei para dizer obrigado.', 'сказа́ти'),
      gap(5, 'Сподіва́юся, ___ ти при́йдеш.', 'що', 'Espero que venhas.', 'que'),
      gap(6, 'Тре́ба, щоб усі́ ___ пра́вду.', 'зна́ли', 'É preciso que todos saibam a verdade.', 'зна́ти'),
      gap(7, 'Чому́ ді́ти ___?', 'пла́чуть', 'Porque choram as crianças?', 'пла́кати'),
      gap(8, 'Вони́ за́вжди ___ ра́зом.', 'смію́ться', 'Eles riem sempre juntos.', 'смія́тися'),
      gap(9, 'Я суму́ю за ___.', 'ма́мою', 'Tenho saudades da minha mãe.', 'ма́ма'),
      gap(10, 'Про що ти ___?', 'мрі́єш', 'Com que sonhas?', 'мрі́яти'),
    ],
  },
  conversation: [
    them('Приві́т… У ме́не пога́ний на́стрій.', 'Olá… Hoje estou em baixo.'),
    write('Pergunte o que aconteceu.', 'Що ста́лося', 'Чому́? Що ста́лося', 'Чому́', 'А що ста́лося', 'Чому́, що ста́лося'),
    them('Я суму́ю за сім’є́ю.', 'Tenho saudades da minha família.'),
    pick('Diga que percebe e que também tem saudades.', 'Розумі́ю тебе́. Я теж суму́ю.', 'Не розумі́ю тебе́. Я смію́ся.', 'Розумі́ю тебе́. Я теж се́рджуся.'),
    them('Ма́ма хо́че, щоб я поверну́лася.', 'A minha mãe quer que eu volte.'),
    pick('Pergunte o que ela própria quer.', 'А чого́ хо́чеш ти?', 'А чого́ хо́че кіт?', 'А хто поверну́вся?'),
    them('Я хо́чу, щоб вони́ приї́хали сюди́.', 'Quero que eles venham cá.'),
    write('Diga que espera que corra tudo bem.', 'Сподіва́юся, все бу́де до́бре', 'Я сподіва́юся, що все бу́де до́бре', 'Сподіва́юся, що все бу́де до́бре', 'Сподіва́юся, усе́ бу́де до́бре', 'Все бу́де до́бре'),
    them('Дя́кую. Ти до́брий друг.', 'Obrigada. És um bom amigo.'),
    write('Dê-lhe força.', 'Трима́йся', 'Трима́йся, все бу́де до́бре'),
  ],
}
