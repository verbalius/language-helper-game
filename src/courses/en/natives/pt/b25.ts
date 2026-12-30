import type { BlockPack } from '../../../../content/native.ts'

export const b25: BlockPack = {
  title: 'Como os de cá',
  items: [
    ['desconhecido, desconhecida', 'Ele mete conversa com desconhecidos no autocarro.', 'Não é «estrangeiro», que é *foreigner*, uma palavra a evitar na cara das pessoas.'],
    ['conversa de circunstância', 'Não tenho jeito nenhum para conversa de circunstância.', 'O tema mais seguro é, claro, o tempo.'],
    ['maneiras, boa educação', 'Então, essas maneiras?', 'Neste sentido, sempre no plural. «Educação», a da escola, é *education*.'],
    ['constrangedor, embaraçoso', 'Fez-se um silêncio constrangedor.'],
    ['sotaque', 'Adoro o seu sotaque!', 'O acento que se escreve numa letra também é *accent*.'],

    ['piada', 'Não percebi a piada.', '«Contar piadas» é *tell jokes*.'],
    ['picardias entre amigos', 'Não fiques chateado, são só picardias entre amigos.', 'É picar os amigos a brincar, sem ninguém levar a mal.'],
    ['sarcástico', 'Estás a ser sarcástico?'],
    ['sentido de humor', 'Ela tem um ótimo sentido de humor.'],
    ['mexericos', 'Senta-te e conta-me os mexericos!', 'Não tem plural. *A gossip* já é uma pessoa: um mexeriqueiro.'],

    ['hábito', 'É difícil perder um hábito.'],
    ['desistir; deixar (um vício)', 'Não desistas agora!', '«Deixar de» fazer uma coisa é *give up* + *-ing*: *give up smoking*.'],
    ['perceber, descobrir (a pensar)', 'Não consigo perceber este mapa.'],
    ['dar-se bem com', 'Dou-me bem com os meus vizinhos.', 'Já *Get on with it!* é «Despacha lá isso!»'],
    ['aturar, aguentar', 'Como é que atura este barulho?'],

    ['estar ansioso por', 'Estou ansioso pelo fim de semana.', 'Vem com um nome ou *-ing*. As cartas formais acabam muitas vezes assim: *I look forward to hearing from you.*'],
    ['ficar sem', 'Ficámos sem leite.'],
    ['aparecer', 'Ele apareceu com uma hora de atraso.', 'Com o som, é «pôr mais alto»: *Turn it up!*'],
    ['apetecer; ter um fraquinho por', 'Apetece-te dar um passeio?', 'Ao contrário de «apetece-me», o sujeito é a pessoa: *I fancy a tea.* Com pessoas: *He fancies her.*'],
    ['acolhedor', 'Que pub tão acolhedor!', 'Só para lugares e coisas. Uma pessoa acolhedora é *welcoming*.'],

    ['Está um lindo dia, não está?', 'Bom dia! Está um lindo dia, não está?', 'Não é bem uma pergunta, é um convite à conversa. Responde-se *Yes, isn’t it?*'],
    ['Vai-se andando, obrigado.', '– Como está? – Vai-se andando, obrigado.', 'À letra, «Nada mal». Tal como o nosso «vai-se andando», diz-se mesmo quando está tudo bem.'],
    ['Não sou grande fã.', '– Gostas de jazz? – Não sou grande fã.', 'É a maneira educada de dizer que não se gosta.'],
    ['Apetece-te um chá?', 'Estás com cara de frio. Apetece-te um chá?', 'Oferece-se chá nas alegrias, nas tristezas e quando não há nada para dizer.'],

    ['A brincar, a brincar, se dizem as verdades.', 'Ele só estava a gozar, mas a brincar, a brincar, se dizem as verdades.', 'À letra: «Muita palavra verdadeira é dita a brincar».'],

    ['gozar com', 'Estás a gozar comigo?', '«Com» é *out of*. Também se diz *take the mick*.'],
    ['picar, meter-se com; irritar', 'Não lhe ligues, só se está a meter contigo.', '*Wind* rima aqui com *find*, como em *wind a clock*, «dar corda a um relógio».'],
  ],
  grammar: {
    title: 'Get on, isn’t it? e «nada mal»',
    body: [
      'Uma palavrinha muda o verbo todo: *give* é «dar», *give up* é «desistir»; *turn* é «virar», *turn up* é «aparecer». Aprenda-os como uma palavra só.',
      'Quando acabam em *to, with, of*, segue-se um nome ou a forma em *-ing*, e não o infinitivo: *I’m looking forward to seeing you.*',
      'O nosso «não é?» serve para tudo; o inglês repete o verbo da frase, como «Está frio, não está?» Afirmação pede negação e vice-versa: *It’s cold, isn’t it? You don’t smoke, do you?*',
      'Repete-se o auxiliar: *She has left, hasn’t she? You’ll come, won’t you?* Se não houver, usa-se *do*: *He works here, doesn’t he?*',
      'Duas exceções: *I’m late, aren’t I?* e *Let’s go, shall we?*',
      'Os britânicos dizem sempre menos do que pensam. *Not bad* é «muito bom», *a bit of a problem* é «um grande problema» e *That’s an interesting idea* quer muitas vezes dizer «não».',
    ],
  },
  gaps: [
    'Hoje está frio, não está?',
    'Não come carne, pois não?',
    'Ela já se foi embora, não foi?',
    'Ligas-me, não ligas?',
    'Eles apareceram tarde, não foi?',
    'Vamos para casa, sim?',
    'Ficámos sem café.',
    'Estou ansioso por te ver.',
    'Não consigo aturar este barulho.',
    'O meu pai deixou de fumar no ano passado.',
    'Ela dá-se bem com toda a gente.',
    'Estou outra vez atrasado, não estou?',
  ],
  conversation: [
    'Que rico tempo, não é? Até agora, só três horas de chuva!',
    'Entre na brincadeira: diga que já ficou sem sapatos secos.',
    'Ah! Não é de cá, pois não?',
    'Diga que não, que se mudou para cá no ano passado.',
    'Bem, o seu inglês não é nada mau.',
    'Agradeça, mas admita que ainda não consegue perceber o sotaque.',
    'Nem eu, e nasci cá! Dá-se bem com os seus vizinhos?',
    'Diga que sim, embora eles sejam um pouco barulhentos.',
    'Um pouco barulhentos? Então é um pesadelo! Apetece-lhe um chá?',
    'Aceite com todo o gosto.',
  ],
}
