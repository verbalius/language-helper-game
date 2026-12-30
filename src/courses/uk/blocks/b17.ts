import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(17)

export const b17: Block = {
  id: 17,
  level: 4,
  title: 'Em casa de amigos',
  words: [
    word('sidaty', 'verb', 'сіда́ти', 'sentar-se', 'Сіда́йте, будь ла́ска.', 'Sente-se, por favor.'),
    word('braty', 'verb', 'бра́ти', 'tirar, levar, tomar', 'Бери́ ще варе́ники!', 'Tira mais pastéis!'),
    word('vziaty', 'verb', 'взя́ти', 'tirar, levar (uma vez)', 'Я візьму́ ка́ву.', 'Vou querer um café.', { alts: ['узя́ти'] }),
    word('daty', 'verb', 'да́ти', 'dar', 'Дай мені́ сіль, будь ла́ска.', 'Dá-me o sal, por favor.'),
    word('davaty', 'verb', 'дава́ти', 'dar (habitualmente)', 'Він за́вжди дає́ до́брі пора́ди.', 'Ele dá sempre bons conselhos.'),

    word('klasty', 'verb', 'кла́сти', 'pôr', 'Не клади́ телефо́н на стіл.', 'Não ponhas o telemóvel na mesa.'),
    word('prynesty', 'verb', 'принести́', 'trazer', 'Принеси́ ще одну́ скля́нку.', 'Traz mais um copo.'),
    word('pokazaty', 'verb', 'показа́ти', 'mostrar', 'Покажи́ мені́ фо́то!', 'Mostra-me as fotografias!'),
    word('sprobuvaty', 'verb', 'спро́бувати', 'provar, tentar', 'Спро́буй, це сма́чно!', 'Prova, é bom!'),
    word('zalyshatysia', 'verb', 'залиша́тися', 'ficar', 'Залиша́йся на вече́рю!', 'Fica para jantar!'),

    word('tarilka', 'noun', 'тарі́лка', 'prato', 'Тарілки́ на столі́.', 'Os pratos estão na mesa.'),
    word('chashka', 'noun', 'ча́шка', 'chávena', 'Ча́шка ка́ви – і до робо́ти!', 'Uma chávena de café e ao trabalho!'),
    word('rushnyk', 'noun', 'рушни́к', 'toalha', 'Рушни́к у ва́нній.', 'A toalha está na casa de banho.', { note: 'Os *рушники́* bordados são um símbolo da Ucrânia: põem-se por baixo do pão nas festas.' }),
    word('vydelka', 'noun', 'виде́лка', 'garfo', 'Мені́ тре́ба виде́лка.', 'Preciso de um garfo.'),
    word('sobaka', 'noun', 'соба́ка', 'cão', 'Не бі́йся, соба́ка до́брий.', 'Não tenhas medo, o cão é bonzinho.', { note: 'É masculino, apesar do *-а*. Também se diz *пес*.' }),

    word('kit', 'noun', 'кіт', 'gato', 'Наш кіт лю́бить ри́бу.', 'O nosso gato gosta de peixe.', { note: 'A gata é *кі́шка*.' }),
    word('hospodar', 'noun', 'господа́р', 'dono, anfitrião', 'Господа́р прино́сить борщ.', 'O dono da casa traz borche.', { note: 'A dona da casa é *господи́ня*.' }),
    word('oberezhno', 'adv', 'обере́жно', 'cuidado', 'Обере́жно, гаря́че!', 'Cuidado, está quente!'),
    word('dosyt', 'adv', 'до́сить', 'bastante, chega', 'Дя́кую, мені́ до́сить.', 'Obrigado, já chega.'),
    word('shchob', 'other', 'щоб', 'para, para que', 'Я прийшо́в, щоб допомогти́.', 'Vim para ajudar.'),
  ],
  phrases: [
    phrase('pryhoshchaitesia', 'Пригоща́йтеся!', 'Sirva-se!', 'Усе́ на столі́. Пригоща́йтеся!', 'Está tudo na mesa. Sirva-se!'),
    phrase('dopomohty', 'Тобі́ допомогти́?', 'Queres ajuda?', 'Бага́то по́суду! Тобі́ допомогти́?', 'Tanta loiça! Queres ajuda?'),
    phrase('za-vecheriu', 'Дя́кую за вече́рю!', 'Obrigado pelo jantar!', 'Дя́кую за вече́рю, усе́ було́ ду́же сма́чно!', 'Obrigado pelo jantar, estava tudo muito bom!'),
    phrase('ne-khvyliuisia', 'Не хвилю́йся!', 'Não te preocupes!', 'Не хвилю́йся, усе́ бу́де до́бре.', 'Não te preocupes, vai correr tudo bem.'),
  ],
  saying: saying('hist', 'Гість у дім – Бог у дім.', 'Quem recebe um convidado recebe uma bênção.', 'Захо́дьте, захо́дьте! Гість у дім – Бог у дім.', 'Entrem, entrem! Um convidado é uma bênção.', { note: 'À letra: «Convidado em casa, Deus em casa».' }),
  slang: [
    slang('ne-parsia', 'friendly', 'Не па́рся!', 'Não te rales!', 'Не па́рся, я сам поми́ю.', 'Não te rales, eu lavo.'),
    slang('vidvaly', 'vulgar', 'Відвали́!', 'Desampara-me a loja!', 'Відвали́ від ме́не!', 'Desampara-me a loja!', { note: 'É agressivo. Convém perceber, não usar.' }),
  ],
  grammar: {
    title: 'O imperativo: pedir e propor',
    body: [
      'Para pedir a um amigo, há duas terminações. Depois de vogal, *-й*: *чита́й, дава́й*. Depois de consoante, quase sempre *-и*: *скажи́, бери́*.',
      'Para várias pessoas, ou com respeito, junta-se *-йте* ou *-іть*: *чита́йте, скажі́ть*.',
      'Alguns ficam sem vogal: *будь – бу́дьте, сядь – ся́дьте*.',
      '«Vamos» diz-se com *-мо*: *ході́мо, спро́буймо*, ou com *дава́й*: *Дава́й чита́ти!*',
      'Para pedir que não se faça, use *не* com o verbo do primeiro tipo: *Не роби́ цього́!*',
      'Para suavizar, junte *будь ла́ска*.',
    ],
    tense: 'imperative',
    verbs: ['чита́ти', 'сказа́ти', 'бу́ти'],
    gaps: [
      gap(1, '___, будь ла́ска, повільні́ше. (ви)', 'Говорі́ть', 'Fale mais devagar, por favor.', 'говори́ти'),
      gap(2, '___ мені́ сіль, бра́те.', 'Дай', 'Dá-me o sal, irmão.', 'да́ти'),
      gap(3, '___ ще борщу́! (ти)', 'Візьми́', 'Tira mais borche!', 'взя́ти'),
      gap(4, '___, будь ла́ска, па́ні Окса́но!', 'Сіда́йте', 'Sente-se, por favor, senhora Oksana!', 'сіда́ти'),
      gap(5, 'Не ___, усе́ до́бре! (ти)', 'хвилю́йся', 'Não te preocupes, está tudo bem!', 'хвилюва́тися'),
      gap(6, '___ мені́ пра́вду. (ти)', 'Скажи́', 'Diz-me a verdade.', 'сказа́ти'),
      gap(7, '___ мені́ фо́то! (ти)', 'Покажи́', 'Mostra-me as fotografias!', 'показа́ти'),
      gap(8, 'Не ___ це, воно́ холо́дне. (ти)', 'пий', 'Não bebas isso, está frio.', 'пи́ти'),
      gap(9, '___ обере́жні! (ви)', 'Бу́дьте', 'Tenham cuidado!', 'бу́ти'),
      gap(10, '___ гуля́ти! (ми)', 'Ході́мо', 'Vamos passear!', 'ходи́ти'),
    ],
  },
  conversation: [
    them('Захо́дь! Сіда́й, пригоща́йся!', 'Entra! Senta-te, serve-te!'),
    write('Agradeça e diga que está tudo muito bom.', 'Дя́кую, усе́ ду́же сма́чно', 'Дя́кую! Все ду́же сма́чно', 'Дя́кую, ду́же сма́чно', 'Дя́кую, все ду́же сма́чно'),
    them('Бери́ ще варе́ники!', 'Tira mais pastéis!'),
    pick('Recuse: já chega, obrigado.', 'Дя́кую, мені́ вже до́сить.', 'Дя́кую, дай ще!', 'Дя́кую, я голо́дний.'),
    them('Ну до́бре. Ой, скі́льки по́суду…', 'Pronto, está bem. Ai, tanta loiça…'),
    write('Ofereça ajuda.', 'Тобі́ допомогти́', 'Допомогти́ тобі́', 'Я допоможу́', 'Я тобі́ допоможу́', 'Дава́й я допоможу́'),
    them('Ні-ні, сиди́! Хо́чеш поба́чити на́ші фо́то?', 'Não, não, deixa-te estar! Queres ver as nossas fotografias?'),
    pick('Diga que sim e peça para as mostrar.', 'Так, покажи́, будь ла́ска!', 'Так, покажі́ться, будь ла́ска!', 'Ні, не пока́зуй!'),
    them('Ось ми в Карпа́тах.', 'Aqui estamos nós nos Cárpatos.'),
    write('No fim, agradeça o jantar.', 'Дя́кую за вече́рю', 'Ду́же дя́кую за вече́рю', 'Дя́кую за вече́рю, до поба́чення'),
  ],
}
