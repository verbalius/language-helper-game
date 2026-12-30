import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(11)

export const b11: Block = {
  id: 11,
  level: 3,
  title: 'Como é ele?',
  words: [
    word('vysokyi', 'adj', 'висо́кий', 'alto', 'Мій брат ду́же висо́кий.', 'O meu irmão é muito alto.', { alts: ['висо́ка', 'висо́ке'] }),
    word('nyzkyi', 'adj', 'низьки́й', 'baixo', 'Стіл зана́дто низьки́й.', 'A mesa é demasiado baixa.', { alts: ['низька́', 'низьке́'] }),
    word('molodyi', 'adj', 'молоди́й', 'jovem', 'Наш лі́кар ще молоди́й.', 'O nosso médico ainda é jovem.', { alts: ['молода́', 'молоде́'] }),
    word('staryi', 'adj', 'стари́й', 'velho', 'Це мій стари́й друг.', 'É um velho amigo meu.', { alts: ['стара́', 'старе́'] }),
    word('rozumnyi', 'adj', 'розу́мний', 'inteligente', 'Яка́ розу́мна дити́на!', 'Que criança tão inteligente!', { alts: ['розу́мна', 'розу́мне'] }),

    word('veselyi', 'adj', 'весе́лий', 'alegre, divertido', 'Вона́ за́вжди весе́ла.', 'Ela está sempre alegre.', { alts: ['весе́ла', 'весе́ле'] }),
    word('sumnyi', 'adj', 'сумни́й', 'triste', 'Чому́ ти таки́й сумни́й?', 'Porque estás tão triste?', { alts: ['сумна́', 'сумне́'] }),
    word('spokiinyi', 'adj', 'спокі́йний', 'calmo', 'У нас спокі́йна ву́лиця.', 'A nossa rua é calma.', { alts: ['спокі́йна', 'спокі́йне'] }),
    word('silnyi', 'adj', 'си́льний', 'forte', 'Він си́льний, але́ до́брий.', 'Ele é forte, mas bondoso.', { alts: ['си́льна', 'си́льне'] }),
    word('chesnyi', 'adj', 'че́сний', 'honesto', 'Скажи́ че́сно: тобі́ подо́бається?', 'Diz com sinceridade: gostas?', { alts: ['че́сна', 'че́сне'] }),

    word('volossia', 'noun', 'воло́сся', 'cabelo', 'У не́ї до́вге воло́сся.', 'Ela tem o cabelo comprido.', { note: 'É neutro e só se usa no singular.' }),
    word('oblychchia', 'noun', 'обли́ччя', 'cara', 'Я пам’ята́ю його́ обли́ччя.', 'Lembro-me da cara dele.'),
    word('usmishka', 'noun', 'у́смішка', 'sorriso', 'Яка́ га́рна у́смішка!', 'Que sorriso tão bonito!'),
    word('kharakter', 'noun', 'хара́ктер', 'feitio, carácter', 'У діду́ся важки́й хара́ктер.', 'O avô tem um feitio difícil.'),
    word('susid', 'noun', 'сусі́д', 'vizinho', 'Наш сусі́д – музика́нт.', 'O nosso vizinho é músico.', { note: 'Uma mulher é *сусі́дка*.' }),

    word('khlopets', 'noun', 'хло́пець', 'rapaz, namorado', 'Це її́ хло́пець.', 'É o namorado dela.'),
    word('divchyna', 'noun', 'ді́вчина', 'rapariga, namorada', 'Хто ця ді́вчина?', 'Quem é esta rapariga?'),
    word('kolir', 'noun', 'ко́лір', 'cor', 'Яки́й твій улю́блений ко́лір?', 'Qual é a tua cor preferida?'),
    word('pamiataty', 'verb', 'пам’ята́ти', 'lembrar-se', 'Ти мене́ пам’ята́єш?', 'Lembras-te de mim?'),
    word('takyi', 'other', 'таки́й', 'tão, assim, tal', 'Він таки́й весе́лий!', 'Ele é tão divertido!', { alts: ['така́', 'таке́'] }),
  ],
  phrases: [
    phrase('yakyi-vin', 'Яки́й він?', 'Como é ele?', 'Ти зна́єш Оле́га? Яки́й він?', 'Conheces o Oleh? Como é ele?', { note: 'De uma mulher pergunta-se *Яка́ вона́?*' }),
    phrase('skhozhyi', 'Ти схо́жий на та́та.', 'És parecido com o teu pai.', 'Ти схо́жий на та́та, а сестра́ схо́жа на ма́му.', 'És parecido com o teu pai, e a tua irmã com a tua mãe.'),
    phrase('dobre-vyhliadaiesh', 'Ти чудо́во вигляда́єш!', 'Estás com ótimo aspeto!', 'О, приві́т! Ти чудо́во вигляда́єш!', 'Olá! Estás com ótimo aspeto!'),
    phrase('poznaiomtesia', 'Познайо́мтеся, це Марко́.', 'Apresento-lhe o Marko.', 'Познайо́мтеся, це Марко́, мій сусі́д.', 'Apresento-lhe o Marko, o meu vizinho.'),
  ],
  saying: saying('odiah', 'Зустріча́ють за о́дягом, а проводжа́ють за ро́зумом.', 'As aparências contam, mas o que fica é a pessoa.', 'Він про́сто вдя́гнений, але́ розу́мний. Зустріча́ють за о́дягом, а проводжа́ють за ро́зумом.', 'Veste-se com simplicidade, mas é inteligente. O que conta é o que a pessoa vale.', { note: 'À letra: «Recebem-te pela roupa, despedem-se de ti pela inteligência».' }),
  slang: [
    slang('krasunchyk', 'friendly', 'красу́нчик', 'jeitoso, craque', 'Ти сам це зроби́в? Красу́нчик!', 'Fizeste isto sozinho? És um craque!'),
    slang('zanuda', 'rude', 'зану́да', 'chato, melga', 'Не будь зану́дою!', 'Não sejas chato!'),
  ],
  grammar: {
    title: 'Os adjetivos mudam com o nome',
    body: [
      'O adjetivo acompanha sempre o caso do nome. No acusativo feminino, *-а* passa a *-у*: *нова́ маши́на – нову́ маши́ну*.',
      'No genitivo, o masculino e o neutro fazem *-ого*: *без старо́го дру́га*. O feminino faz *-ої*: *без ново́ї маши́ни*.',
      'Lê-se *г* e não «v»: *до́брого* soa «dóbroho».',
      'No instrumental: *з до́брим дру́гом*, *з до́брою по́другою*.',
      'No locativo: *у ново́му до́мі*, *у нові́й кварти́рі*.',
      'O plural é igual para todos: *нові́ дру́зі*. No genitivo faz *-их*: *бага́то нови́х дру́зів*.',
    ],
    tables: [
      { title: 'Um amigo novo', rows: [['quem é', 'нови́й друг'], ['vejo', 'ново́го дру́га'], ['sem', 'без ново́го дру́га'], ['ajudo', 'ново́му дру́гові'], ['com', 'з нови́м дру́гом']] },
      { title: 'Uma casa nova', rows: [['o que é', 'нова́ кварти́ра'], ['vejo', 'нову́ кварти́ру'], ['sem', 'без ново́ї кварти́ри'], ['com', 'з ново́ю кварти́рою'], ['em', 'у нові́й кварти́рі']] },
    ],
    gaps: [
      gap(1, 'Я ба́чу ___ маши́ну.', 'нову́', 'Vejo o carro novo.', 'нови́й'),
      gap(2, 'Він п’є ___ ка́ву.', 'гаря́чу', 'Ele bebe café quente.', 'гаря́чий'),
      gap(3, 'У ме́не нема́є ___ бра́та.', 'ста́ршого', 'Não tenho irmão mais velho.', 'ста́рший'),
      gap(4, 'Ми живемо́ в ___ кварти́рі.', 'нові́й', 'Vivemos num apartamento novo.', 'нови́й'),
      gap(5, 'Я говори́в із ___ лі́карем.', 'до́брим', 'Falei com um bom médico.', 'до́брий'),
      gap(6, 'Вона́ живе́ у ___ мі́сті.', 'вели́кому', 'Ela vive numa cidade grande.', 'вели́кий'),
      gap(7, 'Скля́нка ___ води́, будь ла́ска.', 'холо́дної', 'Um copo de água fria, por favor.', 'холо́дний'),
      gap(8, 'Тут бага́то ___ люде́й.', 'до́брих', 'Há aqui muita gente boa.', 'до́брий'),
      gap(9, 'Я ___ його́ обли́ччя.', 'пам’ята́ю', 'Lembro-me da cara dele.', 'пам’ята́ти'),
      gap(10, 'Мої́ ___ дру́зі живу́ть там.', 'старі́', 'Os meus velhos amigos vivem ali.', 'стари́й'),
    ],
  },
  conversation: [
    them('У те́бе є брат? Яки́й він?', 'Tens um irmão? Como é ele?'),
    pick('Diga que é alto e divertido.', 'Він висо́кий і весе́лий.', 'Він низьки́й і весе́лий.', 'Він висо́кий і сумни́й.'),
    them('А він схо́жий на те́бе?', 'E é parecido contigo?'),
    write('Diga que não, que é parecido com o pai.', 'Ні, він схо́жий на та́та', 'Ні, на та́та', 'Він схо́жий на та́та', 'Ні, він схо́жий на ба́тька', 'Він схо́жий на ба́тька', 'Ні, на ба́тька'),
    them('Ким він працю́є?', 'O que faz na vida?'),
    pick('Diga que trabalha num hospital grande.', 'Він працю́є у вели́кій ліка́рні.', 'Він працю́є у вели́ку ліка́рню.', 'Він працю́є у вели́ка ліка́рня.'),
    them('Ого́! Ма́буть, розу́мний.', 'Uau! Deve ser inteligente.'),
    write('Confirme: é muito inteligente.', 'Так, ду́же розу́мний', 'Так, він ду́же розу́мний', 'Він ду́же розу́мний', 'Ду́же розу́мний'),
    them('Познайо́миш нас?', 'Apresentas-nos?'),
    write('Aceite.', 'Звича́йно', 'Так, звича́йно', 'До́бре', 'Дава́й', 'Так'),
  ],
}
