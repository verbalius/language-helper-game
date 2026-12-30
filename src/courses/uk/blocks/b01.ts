import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(1)

export const b01: Block = {
  id: 1,
  level: 1,
  title: 'No café',
  words: [
    word('kava', 'noun', 'ка́ва', 'café', 'Це моя́ ка́ва.', 'Este é o meu café.', { note: 'Em ucraniano não há artigos: *ка́ва* é «café», «um café» e «o café».' }),
    word('chai', 'noun', 'чай', 'chá', 'Чай ду́же гаря́чий.', 'O chá está muito quente.'),
    word('voda', 'noun', 'вода́', 'água', 'Ось ва́ша вода́.', 'Aqui está a sua água.'),
    word('khlib', 'noun', 'хліб', 'pão', 'Це до́брий хліб.', 'Este pão é bom.'),
    word('tse', 'other', 'це', 'isto é, este é', 'Це чай чи ка́ва?', 'Isto é chá ou café?', { note: 'No presente, o verbo «ser» não se diz: *Це ка́ва* é, à letra, «isto café».' }),

    word('tak', 'other', 'так', 'sim', 'Так, це мій чай.', 'Sim, este é o meu chá.'),
    word('ni', 'other', 'ні', 'não (resposta)', 'Ні, це не моя́ ка́ва.', 'Não, este não é o meu café.', { note: '*Ні* responde a uma pergunta; *не* fica antes daquilo que se nega.' }),
    word('dobryi', 'adj', 'до́брий', 'bom', 'До́брий день!', 'Bom dia!', { alts: ['до́бра', 'до́бре'] }),
    word('duzhe', 'adv', 'ду́же', 'muito', 'Це ду́же сма́чно!', 'É muito saboroso!'),
    word('moloko', 'noun', 'молоко́', 'leite', 'Молоко́ холо́дне.', 'O leite está frio.'),

    word('pyty', 'verb', 'пи́ти', 'beber', 'Я п’ю ка́ву вра́нці.', 'Bebo café de manhã.'),
    word('z', 'other', 'з', 'com', 'Ка́ва з молоко́м, будь ла́ска.', 'Um café com leite, por favor.', { note: 'Depois de *з* a palavra muda de forma: *молоко́*, mas *з молоко́м*. Por agora, decore a expressão inteira.', alts: ['із', 'зі'] }),
    word('bez', 'other', 'без', 'sem', 'Чай без цу́кру.', 'Chá sem açúcar.'),
    word('tsukor', 'noun', 'цу́кор', 'açúcar', 'Де цу́кор?', 'Onde está o açúcar?'),
    word('sik', 'noun', 'сік', 'sumo', 'Сік ду́же холо́дний.', 'O sumo está muito frio.'),

    word('hariachyi', 'adj', 'гаря́чий', 'quente', 'Гаря́чий борщ – це сма́чно.', 'Um borche quente sabe bem.', { alts: ['гаря́ча', 'гаря́че'] }),
    word('smachnyi', 'adj', 'смачни́й', 'saboroso', 'Яки́й смачни́й хліб!', 'Que pão tão saboroso!', { alts: ['смачна́', 'смачне́'] }),
    word('tistechko', 'noun', 'ті́стечко', 'bolo, pastel', 'Це ті́стечко ду́же смачне́.', 'Este bolo é muito bom.'),
    word('shche', 'adv', 'ще', 'mais, ainda', 'Ще ка́ву, будь ла́ска.', 'Mais um café, por favor.'),
    word('rakhunok', 'noun', 'раху́нок', 'conta', 'Мо́жна раху́нок?', 'Pode trazer a conta?'),
  ],
  phrases: [
    phrase('bud-laska', 'Будь ла́ска.', 'Por favor. / De nada.', 'Ка́ву, будь ла́ска.', 'Um café, por favor.', { note: 'Serve para pedir, para entregar («aqui tem») e para responder a *дя́кую*.' }),
    phrase('diakuiu', 'Дя́кую!', 'Obrigado! / Obrigada!', 'Дя́кую, ду́же сма́чно!', 'Obrigado, está muito bom!', { note: 'Homens e mulheres dizem da mesma maneira.' }),
    phrase('mozhna', 'Мо́жна ка́ву з молоко́м?', 'Pode ser um café com leite?', 'До́брий день! Мо́жна ка́ву з молоко́м?', 'Bom dia! Pode ser um café com leite?', { note: '*Мо́жна* quer dizer «é possível». É a forma mais simples de pedir com educação.' }),
    phrase('skilky', 'Скі́льки з ме́не?', 'Quanto lhe devo?', 'Дя́кую! Скі́льки з ме́не?', 'Obrigada! Quanto lhe devo?'),
  ],
  saying: saying('khlib', 'Хліб – усьому́ голова́.', 'O pão é o mais importante de tudo.', 'Не викида́й! Хліб – усьому́ голова́.', 'Não deites fora! O pão é sagrado.', { note: 'À letra: «O pão é a cabeça de tudo». Na Ucrânia, o pão trata-se com muito respeito.' }),
  slang: [
    slang('klas', 'friendly', 'Клас!', 'Fixe!', 'Ти вже тут? Клас!', 'Já estás aqui? Fixe!', { note: 'Também se diz *кла́сно*.' }),
    slang('davai', 'friendly', 'Дава́й!', 'Bora! Vá!', 'Ще по ка́ві? – Дава́й!', '– Mais um café? – Bora!', { note: 'Também se usa para despedir-se ao telefone: *Ну, дава́й!*' }),
  ],
  grammar: {
    title: 'Masculino, feminino e neutro',
    body: [
      'Não há artigos e, no presente, o verbo «ser» desaparece: *Це чай.* – «Isto é chá.» *Я Марі́я.* – «Eu sou a Maria.»',
      'Há três géneros, e vê-se pela última letra. Em consoante, é masculino: *чай*, *хліб*. Em *-а* ou *-я*, feminino: *ка́ва*. Em *-о* ou *-е*, neutro: *молоко́*.',
      '«Meu» concorda com a palavra: *мій чай*, *моя́ ка́ва*, *моє́ молоко́*. «Teu» faz igual: *твій*, *твоя́*, *твоє́*.',
      'Os adjetivos também: *смачни́й хліб*, *смачна́ ка́ва*, *смачне́ молоко́*.',
      'Para negar, ponha *не* antes: *Це не чай.* – «Isto não é chá.»',
      'Os pronomes seguem o género, mesmo para coisas: o pão é *він*, a água é *вона́*, o leite é *воно́*.',
    ],
    tables: [
      { title: 'Masculino: чай', rows: [['meu', 'мій'], ['teu', 'твій'], ['saboroso', 'смачни́й'], ['ele', 'він']] },
      { title: 'Feminino: ка́ва', rows: [['minha', 'моя́'], ['tua', 'твоя́'], ['saborosa', 'смачна́'], ['ela', 'вона́']] },
      { title: 'Neutro: молоко́', rows: [['meu', 'моє́'], ['teu', 'твоє́'], ['saboroso', 'смачне́'], ['ele (neutro)', 'воно́']] },
    ],
    gaps: [
      gap(1, 'Це ___ чай.', 'мій', 'Este é o meu chá.', 'meu'),
      gap(2, 'Це ___ ка́ва.', 'моя́', 'Este é o meu café.', 'meu'),
      gap(3, 'Це ___ молоко́.', 'моє́', 'Este é o meu leite.', 'meu'),
      gap(4, 'Де ___ сік?', 'твій', 'Onde está o teu sumo?', 'teu'),
      gap(5, 'Де ___ вода́?', 'твоя́', 'Onde está a tua água?', 'tua'),
      gap(6, 'Це ду́же ___ ка́ва.', 'смачна́', 'Este café é muito bom.', 'смачни́й'),
      gap(7, 'Це ду́же ___ ті́стечко.', 'смачне́', 'Este bolo é muito bom.', 'смачни́й'),
      gap(8, 'Вода́ ___.', 'гаря́ча', 'A água está quente.', 'гаря́чий'),
      gap(9, 'Це ___ ка́ва, це чай.', 'не', 'Isto não é café, é chá.', 'não'),
      gap(10, 'Де хліб? – Ось ___.', 'він', '– Onde está o pão? – Aqui está ele.', 'ele'),
      gap(11, 'Де ка́ва? – Ось ___.', 'вона́', '– Onde está o café? – Aqui está.', 'ela'),
    ],
  },
  conversation: [
    them('До́брий день!', 'Bom dia!'),
    write('Cumprimente e peça um café, por favor.', 'До́брий день! Ка́ву, будь ла́ска', 'Ка́ву, будь ла́ска', 'До́брий день, ка́ву, будь ла́ска', 'До́брий день! Мо́жна ка́ву', 'Мо́жна ка́ву', 'Мо́жна ка́ву, будь ла́ска'),
    them('З молоко́м?', 'Com leite?'),
    pick('Diga que sim, com leite e sem açúcar.', 'Так, з молоко́м, без цу́кру.', 'Ні, з цу́кром, без молока́.', 'Так, без молока́ і без цу́кру.'),
    them('Ось ва́ша ка́ва. Ще ті́стечко?', 'Aqui está o seu café. Mais um bolo?'),
    write('Recuse e agradeça.', 'Ні, дя́кую', 'Ні, дя́кую, не тре́ба', 'Дя́кую, ні'),
    them('Ну як, сма́чно?', 'Então, está bom?'),
    pick('Diga que o café está muito bom.', 'Так, ка́ва ду́же смачна́!', 'Так, ка́ва ду́же смачни́й!', 'Так, ка́ва ду́же смачне́!'),
    them('Дя́кую! Щось ще?', 'Obrigado! Mais alguma coisa?'),
    write('Pergunte quanto deve.', 'Скі́льки з ме́не', 'Ні, скі́льки з ме́не', 'Мо́жна раху́нок', 'Раху́нок, будь ла́ска', 'Мо́жна раху́нок, будь ла́ска'),
  ],
}
