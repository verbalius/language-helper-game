import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(12)

export const b12: Block = {
  id: 12,
  level: 3,
  title: 'Viagens',
  words: [
    word('podorozh', 'noun', 'по́дорож', 'viagem', 'Це була́ до́вга по́дорож.', 'Foi uma viagem longa.', { note: 'É feminino.' }),
    word('kvytok', 'noun', 'квито́к', 'bilhete', 'Оди́н квито́к до Льво́ва, будь ла́ска.', 'Um bilhete para Lviv, por favor.'),
    word('poizd', 'noun', 'по́їзд', 'comboio', 'По́їзд за п’ять хвили́н.', 'O comboio é daqui a cinco minutos.', { alts: ['по́тяг'] }),
    word('litak', 'noun', 'літа́к', 'avião', 'Літа́к уже́ в не́бі.', 'O avião já está no céu.'),
    word('valiza', 'noun', 'валі́за', 'mala de viagem', 'Моя́ валі́за ду́же важка́.', 'A minha mala é muito pesada.'),

    word('pasport', 'noun', 'па́спорт', 'passaporte', 'Де мій па́спорт?', 'Onde está o meu passaporte?'),
    word('kordon', 'noun', 'кордо́н', 'fronteira', 'Ми до́вго чека́ли на кордо́ні.', 'Esperámos muito tempo na fronteira.'),
    word('kraina', 'noun', 'краї́на', 'país', 'Португа́лія – га́рна краї́на.', 'Portugal é um país bonito.'),
    word('hotel', 'noun', 'готе́ль', 'hotel', 'Наш готе́ль бі́ля мо́ря.', 'O nosso hotel fica junto ao mar.'),
    word('doroha', 'noun', 'доро́га', 'estrada, caminho', 'Яка́ пога́на доро́га!', 'Que estrada tão má!'),

    word('hora', 'noun', 'гора́', 'montanha', 'Улі́тку ми ї́здимо в го́ри.', 'No verão vamos para a montanha.'),
    word('misiats', 'noun', 'мі́сяць', 'mês', 'Я був там мі́сяць.', 'Estive lá um mês.', { note: 'Também quer dizer «lua».' }),
    word('rik', 'noun', 'рік', 'ano', 'Ми живемо́ тут уже́ рік.', 'Vivemos aqui há um ano.', { note: 'Conta-se *оди́н рік, два ро́ки, п’ять ро́ків*.' }),
    word('yikhaty', 'verb', 'ї́хати', 'ir de transporte (agora)', 'Я ї́ду додо́му.', 'Vou para casa.'),
    word('yizdyty', 'verb', 'ї́здити', 'ir de transporte (habitualmente)', 'Я щодня́ ї́зджу на робо́ту.', 'Vou todos os dias para o trabalho.'),

    word('khodyty', 'verb', 'ходи́ти', 'ir a pé (habitualmente), andar', 'Ді́ти хо́дять до шко́ли.', 'As crianças vão à escola.'),
    word('letity', 'verb', 'леті́ти', 'voar, ir de avião', 'За́втра ми летимо́ до Лісабо́на.', 'Amanhã voamos para Lisboa.'),
    word('povertatysia', 'verb', 'поверта́тися', 'voltar', 'Коли́ ти поверта́єшся?', 'Quando voltas?'),
    word('kudy', 'adv', 'куди́', 'para onde', 'Куди́ ви ї́дете?', 'Para onde vão?', { note: '*Де* é «onde está»; *куди́* é «para onde vai».' }),
    word('dodomu', 'adv', 'додо́му', 'para casa', 'Мені́ час додо́му.', 'Está na hora de eu ir para casa.'),
  ],
  phrases: [
    phrase('shchaslyvoi-dorohy', 'Щасли́вої доро́ги!', 'Boa viagem!', 'Ти вже ї́деш? Щасли́вої доро́ги!', 'Já vais? Boa viagem!'),
    phrase('koly-vidpravlennia', 'Коли́ насту́пний по́їзд?', 'Quando é o próximo comboio?', 'Ви́бачте, коли́ насту́пний по́їзд до Ки́єва?', 'Desculpe, quando é o próximo comboio para Kyiv?'),
    phrase('tudy-i-nazad', 'Туди́ й наза́д, будь ла́ска.', 'Ida e volta, por favor.', 'Вам в оди́н бік? – Туди́ й наза́д, будь ла́ска.', '– Só ida? – Ida e volta, por favor.'),
    phrase('tut-vilno', 'Тут ві́льно?', 'Este lugar está livre?', 'Ви́бачте, тут ві́льно? – Так, сіда́йте.', '– Desculpe, este lugar está livre? – Está, sente-se.'),
  ],
  saying: saying('tykhishe', 'Ти́хіше ї́деш – да́лі бу́деш.', 'Devagar se vai ao longe.', 'Не поспіша́й! Ти́хіше ї́деш – да́лі бу́деш.', 'Não tenhas pressa! Devagar se vai ao longe.', { note: 'À letra: «Quanto mais devagar vais, mais longe chegas».' }),
  slang: [
    slang('dui-siudy', 'friendly', 'Дуй сюди́!', 'Põe-te aqui a andar!', 'Де ти? Дуй сюди́!', 'Onde estás? Põe-te aqui a andar!'),
    slang('hlush', 'rude', 'глуш', 'fim do mundo', 'Він живе́ в які́йсь глу́ші.', 'Ele vive no fim do mundo.', { note: 'Pode ofender quem é da terra.' }),
  ],
  grammar: {
    title: 'Ir: a pé ou de transporte, uma vez ou sempre',
    body: [
      'O ucraniano separa o que nós juntamos em «ir». A pé é *іти́*; de carro, autocarro ou comboio é *ї́хати*.',
      'Cada um tem um par. *Іти́* e *ї́хати* são uma viagem, agora: *Я йду додо́му.* *Ходи́ти* e *ї́здити* são hábito ou ida e volta: *Я ходжу́ на робо́ту.*',
      'O destino responde a *куди́*. Com *у* ou *на* usa-se o acusativo: *Я йду в шко́лу.* Parado, usa-se o locativo: *Я в шко́лі.*',
      'Também pode usar *до* e o genitivo: *до шко́ли*, *до Ки́єва*.',
      'O meio de transporte vai no instrumental: *ї́хати по́їздом, авто́бусом, маши́ною*.',
      '*Ї́хати: ї́ду, ї́деш. Ї́здити: ї́зджу, ї́здиш. Ходи́ти: ходжу́, хо́диш.*',
    ],
    tense: 'present',
    verbs: ['ї́хати', 'ї́здити', 'ходи́ти'],
    gaps: [
      gap(1, 'Я за́раз ___ в авто́бусі.', 'ї́ду', 'Agora vou no autocarro.', 'ї́хати'),
      gap(2, 'Щолі́та ми ___ на мо́ре.', 'ї́здимо', 'Todos os verões vamos para o mar.', 'ї́здити'),
      gap(3, 'Вона́ щодня́ ___ в парк пі́шки.', 'хо́дить', 'Ela vai todos os dias a pé ao parque.', 'ходи́ти'),
      gap(4, 'Куди́ ти за́раз ___ пі́шки?', 'йдеш', 'Aonde vais agora a pé?', 'іти́', ['іде́ш']),
      gap(5, 'Ді́ти йдуть у ___.', 'шко́лу', 'As crianças vão para a escola.', 'шко́ла'),
      gap(6, 'Ді́ти вже в ___.', 'шко́лі', 'As crianças já estão na escola.', 'шко́ла'),
      gap(7, 'Я ї́ду ___.', 'по́їздом', 'Vou de comboio.', 'по́їзд'),
      gap(8, 'Ми ї́демо до ___.', 'Ки́єва', 'Vamos para Kyiv.', 'Ки́їв'),
      gap(9, 'Вчо́ра ми ___ в го́ри маши́ною.', 'ї́здили', 'Ontem fomos à montanha de carro.', 'ї́здити'),
      gap(10, 'Я ___ на робо́ту пі́шки.', 'ходжу́', 'Vou a pé para o trabalho.', 'ходи́ти'),
    ],
  },
  conversation: [
    them('До́брий день! Куди́ ви ї́дете?', 'Bom dia! Para onde vai?'),
    write('Peça um bilhete para Lviv, por favor.', 'Оди́н квито́к до Льво́ва, будь ла́ска', 'Квито́к до Льво́ва, будь ла́ска', 'До Льво́ва, будь ла́ска', 'Оди́н квито́к до Льво́ва'),
    them('В оди́н бік?', 'Só ida?'),
    write('Diga que é ida e volta.', 'Туди́ й наза́д', 'Ні, туди́ й наза́д', 'Туди́ й наза́д, будь ла́ска', 'Ні, туди́ й наза́д, будь ла́ска'),
    them('Коли́ ви поверта́єтеся?', 'Quando volta?'),
    pick('Diga que volta daqui a uma semana.', 'Я поверта́юся че́рез ти́ждень.', 'Я поверта́вся че́рез ти́ждень.', 'Я поверта́юся че́рез рік.'),
    them('До́бре. Ваш по́їзд о во́сьмій.', 'Muito bem. O seu comboio é às oito.'),
    pick('Pergunte se se vai a pé até à estação.', 'А до вокза́лу мо́жна йти пі́шки?', 'А до вокза́лу мо́жна ї́хати по́їздом?', 'А вокза́л уже́ йде пі́шки?'),
    them('Так, це бли́зько. Щасли́вої доро́ги!', 'Sim, é perto. Boa viagem!'),
    write('Agradeça.', 'Дя́кую', 'Ду́же дя́кую', 'Дя́кую, до поба́чення'),
  ],
}
