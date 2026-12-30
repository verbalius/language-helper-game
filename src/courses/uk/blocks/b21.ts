import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(21)

export const b21: Block = {
  id: 21,
  level: 5,
  title: 'O que penso',
  words: [
    word('dumka', 'noun', 'ду́мка', 'opinião, pensamento', 'Яка́ твоя́ ду́мка?', 'Qual é a tua opinião?'),
    word('pytannia', 'noun', 'пита́ння', 'pergunta, questão', 'У ме́не є пита́ння.', 'Tenho uma pergunta.'),
    word('vidpovid', 'noun', 'відпо́відь', 'resposta', 'Я чека́ю на відпо́відь.', 'Estou à espera de resposta.', { note: 'É feminino.' }),
    word('prychyna', 'noun', 'причи́на', 'razão, causa', 'Це не причи́на.', 'Isso não é razão.'),
    word('pryklad', 'noun', 'при́клад', 'exemplo', 'Дай мені́ при́клад.', 'Dá-me um exemplo.', { note: '«Por exemplo» é *напри́клад*.' }),

    word('sens', 'noun', 'сенс', 'sentido', 'У цьо́му є сенс.', 'Isso faz sentido.'),
    word('rich', 'noun', 'річ', 'coisa', 'Це ду́же потрі́бна річ.', 'É uma coisa muito útil.', { note: 'É feminino. No plural, *ре́чі* também são os pertences.' }),
    word('vvazhaty', 'verb', 'вважа́ти', 'considerar, achar', 'Я вважа́ю, що це поми́лка.', 'Acho que é um erro.'),
    word('pohodzhuvatysia', 'verb', 'пого́джуватися', 'concordar', 'Я з тобо́ю пого́джуюся.', 'Concordo contigo.'),
    word('viryty', 'verb', 'ві́рити', 'acreditar', 'Я тобі́ ві́рю.', 'Acredito em ti.', { note: 'Pede dativo: *ві́рити дру́гові*.' }),

    word('zdavatysia', 'verb', 'здава́тися', 'parecer', 'Мені́ здає́ться, що він пра́вий.', 'Parece-me que ele tem razão.'),
    word('poiasnyty', 'verb', 'поясни́ти', 'explicar', 'Мо́жеш поясни́ти ще раз?', 'Podes explicar outra vez?'),
    word('shcho', 'other', 'що', 'que', 'Я зна́ю, що ти тут.', 'Sei que estás aqui.', { note: 'Quando liga duas frases, leva vírgula antes.' }),
    word('bo', 'other', 'бо', 'porque', 'Я не прийшо́в, бо був хво́рий.', 'Não vim porque estava doente.', { alts: ['тому́ що'], note: 'Mais formal: *тому́ що*.' }),
    word('khocha', 'other', 'хоча́', 'embora', 'Хоча́ було́ пі́зно, ми пішли́ гуля́ти.', 'Embora fosse tarde, fomos passear.', { alts: ['хоч'] }),

    word('tomu', 'other', 'тому́', 'por isso', 'Іде́ дощ, тому́ я вдо́ма.', 'Está a chover, por isso estou em casa.'),
    word('prote', 'other', 'проте́', 'no entanto', 'До́рого, проте́ я́кісно.', 'É caro, no entanto tem qualidade.', { alts: ['одна́к'] }),
    word('zvychaino', 'adv', 'звича́йно', 'claro', 'Звича́йно, я допоможу́!', 'Claro que ajudo!'),
    word('navit', 'adv', 'на́віть', 'até, mesmo', 'На́віть ді́ти це зна́ють.', 'Até as crianças sabem isso.'),
    word('riznyi', 'adj', 'рі́зний', 'diferente', 'У нас рі́зні думки́.', 'Temos opiniões diferentes.', { alts: ['рі́зна', 'рі́зне'] }),
  ],
  phrases: [
    phrase('na-moiu-dumku', 'На мою́ ду́мку, це до́бра іде́я.', 'Na minha opinião, é uma boa ideia.', 'Що ска́жеш? – На мою́ ду́мку, це до́бра іде́я.', '– O que dizes? – Na minha opinião, é uma boa ideia.'),
    phrase('ne-zhoden', 'Я не зго́ден.', 'Não concordo.', 'Ви́бач, але́ я не зго́ден.', 'Desculpa, mas não concordo.', { note: 'Uma mulher diz *Я не зго́дна*.' }),
    phrase('zalezhyt', 'Це зале́жить від пого́ди.', 'Depende do tempo.', 'Ти при́йдеш? – Це зале́жить від пого́ди.', '– Vens? – Depende do tempo.'),
    phrase('maiu-na-uvazi', 'Що ти ма́єш на ува́зі?', 'O que queres dizer com isso?', 'Я не розумі́ю. Що ти ма́єш на ува́зі?', 'Não percebo. O que queres dizer com isso?'),
  ],
  saying: saying('skilky-liudei', 'Скі́льки люде́й, сті́льки й думо́к.', 'Cada cabeça, sua sentença.', 'Ми не пого́джуємося. Скі́льки люде́й, сті́льки й думо́к.', 'Não estamos de acordo. Cada cabeça, sua sentença.'),
  slang: [
    slang('zharty', 'friendly', 'Жа́рти набі́к.', 'Agora a sério.', 'Жа́рти набі́к, що ти ду́маєш?', 'Agora a sério, o que achas?', { note: 'À letra: «brincadeiras para o lado».' }),
    slang('durnytsi', 'rude', 'дурни́ці', 'disparates', 'Не говори́ дурни́ць!', 'Não digas disparates!'),
  ],
  grammar: {
    title: 'Ligar frases: що, бо, тому́, хоча́',
    body: [
      '*Що* liga uma opinião ao resto: *Я ду́маю, що це пра́вда.* Ao contrário do português, nunca pede outra forma do verbo.',
      'A causa diz-se com *бо* ou *тому́ що*: *Я вдо́ма, бо хво́рий.*',
      'A consequência diz-se com *тому́*: *Я хво́рий, тому́ я вдо́ма.*',
      'O contraste diz-se com *але́*, *проте́* ou *хоча́*.',
      'Para uma pergunta dentro da frase, use *чи*: *Я не зна́ю, чи він при́йде.* – «Não sei se ele vem.»',
      'Quando ligam duas frases, separe-as com vírgula.',
    ],
    gaps: [
      gap(1, 'Я ду́маю, ___ це пра́вда.', 'що', 'Acho que é verdade.', 'que'),
      gap(2, 'Він удо́ма, ___ хво́рий.', 'бо', 'Ele está em casa porque está doente.', 'porque', ['тому́ що']),
      gap(3, 'Я не зна́ю, ___ вона́ при́йде.', 'чи', 'Não sei se ela vem.', 'se'),
      gap(4, 'Іде́ дощ, ___ ми вдо́ма.', 'тому́', 'Está a chover, por isso estamos em casa.', 'por isso'),
      gap(5, '___ хо́лодно, ді́ти гуля́ють.', 'Хоча́', 'Embora esteja frio, as crianças passeiam.', 'embora', ['Хоч']),
      gap(6, 'Я ___, що ти пра́вий.', 'вважа́ю', 'Acho que tens razão.', 'вважа́ти'),
      gap(7, 'Мені́ ___, що бу́де дощ.', 'здає́ться', 'Parece-me que vai chover.', 'здава́тися'),
      gap(8, 'Ми з ва́ми ___.', 'пого́джуємося', 'Concordamos convosco.', 'пого́джуватися'),
      gap(9, 'Я тобі́ не ___!', 'ві́рю', 'Não acredito em ti!', 'ві́рити'),
      gap(10, 'На мою́ ___, це до́рого.', 'ду́мку', 'Na minha opinião, é caro.', 'ду́мка'),
    ],
  },
  conversation: [
    them('Що ти ду́маєш про цей фільм?', 'O que achas deste filme?'),
    pick('Diga que, na sua opinião, é interessante mas longo.', 'На мою́ ду́мку, він ціка́вий, але́ до́вгий.', 'На мою́ ду́мку, він до́вгий, бо ціка́вий.', 'На мою́ ду́мку, він коро́ткий.'),
    them('А мені́ здає́ться, що він пога́ний.', 'Pois a mim parece-me que é mau.'),
    write('Pergunte porquê.', 'Чому́', 'А чому́', 'Чому́ ти так ду́маєш', 'А чому́ ти так ду́маєш'),
    them('Бо нічо́го не зрозумі́ло!', 'Porque não se percebe nada!'),
    write('Diga que não concorda.', 'Я не зго́ден', 'Я не зго́дна', 'Не зго́ден', 'Не зго́дна', 'Я не пого́джуюся', 'Ви́бач, я не зго́ден', 'Ви́бач, я не зго́дна'),
    them('Тоді́ поясни́ мені́!', 'Então explica-me!'),
    pick('Explique: ele voltou porque amava a família.', 'Він поверну́вся, бо люби́в сім’ю́.', 'Він поверну́вся, хоча́ люби́в сім’ю́.', 'Він поверну́вся, тому́ люби́в сім’ю́.'),
    them('А, тепе́р розумі́ю. Ма́єш ра́цію.', 'Ah, agora percebo. Tens razão.'),
    write('Diga: cada cabeça, sua sentença.', 'Скі́льки люде́й, сті́льки й думо́к', 'Скі́льки люде́й, сті́льки думо́к'),
  ],
}
