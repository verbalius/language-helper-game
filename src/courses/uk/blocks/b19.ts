import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(19)

export const b19: Block = {
  id: 19,
  level: 4,
  title: 'Telefone e Internet',
  words: [
    word('telefon', 'noun', 'телефо́н', 'telefone, telemóvel', 'Мій телефо́н розряди́вся.', 'O meu telemóvel ficou sem bateria.'),
    word('dzvinok', 'noun', 'дзвіно́к', 'chamada', 'Ти чув дзвіно́к?', 'Ouviste a chamada?'),
    word('povidomlennia', 'noun', 'повідо́млення', 'mensagem', 'Я отри́мав твоє́ повідо́млення.', 'Recebi a tua mensagem.'),
    word('internet', 'noun', 'інтерне́т', 'Internet', 'Тут є інтерне́т?', 'Há aqui Internet?'),
    word('merezha', 'noun', 'мере́жа', 'rede', 'Мере́жі нема́є.', 'Não há rede.'),

    word('parol', 'noun', 'паро́ль', 'palavra-passe', 'Яки́й паро́ль від вайфа́ю?', 'Qual é a palavra-passe do wi-fi?'),
    word('ekran', 'noun', 'екра́н', 'ecrã', 'Екра́н розби́вся.', 'O ecrã partiu-se.'),
    word('fotohrafiia', 'noun', 'фотогра́фія', 'fotografia', 'Надішли́ мені́ фотогра́фію!', 'Envia-me a fotografia!', { alts: ['фо́то'] }),
    word('posylannia', 'noun', 'посила́ння', 'ligação, link', 'Ось посила́ння на кварти́ру.', 'Aqui está o link do apartamento.'),
    word('novyna', 'noun', 'новина́', 'notícia', 'У ме́не до́бра новина́!', 'Tenho uma boa notícia!'),

    word('dzvonyty', 'verb', 'дзвони́ти', 'telefonar', 'Я дзвоню́ ма́мі щодня́.', 'Telefono à minha mãe todos os dias.', { note: 'Pede dativo: telefona-se a alguém. Também se diz *телефонува́ти*.' }),
    word('vidpovidaty', 'verb', 'відповіда́ти', 'responder', 'Чому́ ти не відповіда́єш?', 'Porque não respondes?'),
    word('nadislaty', 'verb', 'надісла́ти', 'enviar', 'Я надішлю́ тобі́ адре́су.', 'Envio-te a morada.'),
    word('vmykaty', 'verb', 'вмика́ти', 'ligar (um aparelho)', 'Не вмика́й телеві́зор.', 'Não ligues a televisão.', { alts: ['умика́ти'] }),
    word('vymykaty', 'verb', 'вимика́ти', 'desligar', 'Я вимика́ю телефо́н на ніч.', 'Desligo o telemóvel à noite.'),

    word('zabuty', 'verb', 'забу́ти', 'esquecer', 'Я забу́ла паро́ль.', 'Esqueci-me da palavra-passe.'),
    word('chuty', 'verb', 'чу́ти', 'ouvir', 'Я вас пога́но чу́ю.', 'Ouço-o mal.', { note: '*Чу́ти* é captar o som; *слу́хати* é prestar atenção.' }),
    word('svii', 'other', 'свій', 'seu, próprio', 'Ко́жен лю́бить своє́ мі́сто.', 'Cada um gosta da sua cidade.', { alts: ['своя́', 'своє́'] }),
    word('shchos', 'other', 'щось', 'alguma coisa', 'Ти щось сказа́в?', 'Disseste alguma coisa?'),
    word('nichoho', 'other', 'нічо́го', 'nada, não faz mal', 'Я нічо́го не чу́ю.', 'Não ouço nada.', { note: 'Com *нічо́го, ніхто́, ніко́ли* o verbo leva também *не*.' }),
  ],
  phrases: [
    phrase('alo', 'Алло́, я вас слу́хаю.', 'Estou? Diga.', 'Алло́, я вас слу́хаю. – До́брий день, це Андрі́й.', '– Estou? Diga. – Bom dia, é o Andríi.'),
    phrase('peredzvoniu', 'Я тобі́ передзвоню́.', 'Já te ligo.', 'Ви́бач, я на робо́ті. Я тобі́ передзвоню́.', 'Desculpa, estou no trabalho. Já te ligo.'),
    phrase('pohano-chuty', 'Вас пога́но чу́ти.', 'Ouve-se mal.', 'Алло́? Вас пога́но чу́ти. Повтори́ть, будь ла́ска.', 'Estou? Ouve-se mal. Repita, por favor.'),
    phrase('skynesh', 'Скинь мені́ но́мер.', 'Manda-me o número.', 'Скинь мені́ но́мер, я подзвоню́.', 'Manda-me o número, eu ligo.'),
  ],
  saying: saying('slovo', 'Сло́во не горобе́ць: ви́летить – не спійма́єш.', 'Palavra dita não volta atrás.', 'Поду́май, а по́тім пиши́. Сло́во не горобе́ць: ви́летить – не спійма́єш.', 'Pensa antes de escrever. Palavra dita não volta atrás.', { note: 'À letra: «A palavra não é um pardal: se voar, já não a apanhas».' }),
  slang: [
    slang('zavysaty', 'friendly', 'зависа́ти', 'passar horas, bloquear', 'Він зависа́є в телефо́ні.', 'Ele passa horas no telemóvel.'),
    slang('ihnoryty', 'friendly', 'ігно́рити', 'ignorar, dar desprezo', 'Чому́ ти мене́ ігно́риш?', 'Porque me ignoras?'),
  ],
  grammar: {
    title: 'Свій, -ся e as negações',
    body: [
      '*Свій* quer dizer «do próprio sujeito» e serve para todas as pessoas: *Я люблю́ свою́ робо́ту, ти лю́биш свою́ робо́ту.*',
      'Compare: *Він ба́чить свого́ бра́та* (o irmão dele próprio) e *Він ба́чить його́ бра́та* (o de outro homem).',
      'A terminação *-ся* funciona como o nosso «-se», mas nunca se separa do verbo: *я диви́вся, вона́ поверну́лася*.',
      'Muitas vezes diz que algo acontece sozinho: *Екра́н розби́вся.* – «O ecrã partiu-se.»',
      'As negações somam-se: *Ніхто́ нічо́го не сказа́в.* – «Ninguém disse nada.»',
      'Para algo incerto, junte *-сь* a uma pergunta: *хтось, щось, десь, коли́сь*.',
    ],
    tense: 'present',
    verbs: ['дзвони́ти', 'чу́ти'],
    gaps: [
      gap(1, 'Я люблю́ ___ робо́ту.', 'свою́', 'Gosto do meu trabalho.', 'свій'),
      gap(2, 'Ти знайшо́в ___ телефо́н?', 'свій', 'Encontraste o teu telemóvel?', 'свій'),
      gap(3, 'Ніхто́ ___ відповіда́є.', 'не', 'Ninguém responde.', 'não'),
      gap(4, 'Я ___ не чу́ю!', 'нічо́го', 'Não ouço nada!', 'nada'),
      gap(5, '___ дзвони́в? – Так, твоя́ ма́ма.', 'Хтось', '– Alguém telefonou? – Sim, a tua mãe.', 'alguém'),
      gap(6, 'Екра́н ___.', 'розби́вся', 'O ecrã partiu-se.', 'розби́тися'),
      gap(7, 'Я ___ ма́мі щодня́.', 'дзвоню́', 'Telefono à minha mãe todos os dias.', 'дзвони́ти'),
      gap(8, 'Ви мене́ до́бре ___?', 'чу́єте', 'Está a ouvir-me bem?', 'чу́ти'),
      gap(9, 'Марі́я вже ___ додо́му.', 'поверну́лася', 'A Maria já voltou para casa.', 'поверну́тися'),
      gap(10, 'Я ___ не був у Ки́єві.', 'ніко́ли', 'Nunca estive em Kyiv.', 'nunca'),
    ],
  },
  conversation: [
    them('Алло́, я вас слу́хаю.', 'Estou? Diga.'),
    write('Cumprimente e diga que é a Ana.', 'До́брий день, це А́на', 'До́брий день! Це А́на', 'Приві́т, це А́на', 'Приві́т! Це А́на'),
    them('Хто? Вас пога́но чу́ти!', 'Quem? Ouve-se mal!'),
    pick('Pergunte se agora a ouve bem.', 'А за́раз ви мене́ до́бре чу́єте?', 'А за́раз ви мене́ до́бре слу́хаєте му́зику?', 'А за́раз я вас не чу́ю?'),
    them('Так, тепе́р до́бре. Що ста́лося?', 'Sim, agora bem. O que aconteceu?'),
    pick('Diga que se esqueceu da palavra-passe.', 'Я забу́ла паро́ль.', 'Я забу́ла телефо́н.', 'Я зна́ю паро́ль.'),
    them('Нічо́го! Я надішлю́ нови́й.', 'Não faz mal! Eu envio uma nova.'),
    write('Peça para a enviar por mensagem.', 'Надішлі́ть повідо́мленням, будь ла́ска', 'Надішлі́ть, будь ла́ска, повідо́мленням', 'Надішлі́ть мені́ повідо́мленням, будь ла́ска', 'Надішлі́ть його́ повідо́мленням, будь ла́ска', 'Надішлі́ть повідо́мленням', 'Надішлі́ть його́ повідо́мленням'),
    them('До́бре, за хвили́ну.', 'Está bem, daqui a um minuto.'),
    write('Agradeça.', 'Дя́кую', 'Ду́же дя́кую', 'Дя́кую, до поба́чення'),
  ],
}
