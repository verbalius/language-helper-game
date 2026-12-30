import type { BlockPack } from '../../../../content/native.ts'

export const b14: BlockPack = {
  title: 'Arrendar casa',
  items: [
    ['renda (da casa)', 'A renda é demasiado alta.'],
    ['senhorio', 'O meu senhorio vive em Espanha.', 'Se for mulher, *landlady*.'],
    ['caução', 'Devolveram-lhe a caução?'],
    ['contrato', 'Leia o contrato antes de assinar.'],
    ['incluído', 'O pequeno-almoço está incluído?'],

    ['mobília, móveis', 'Precisamos de móveis novos.', 'Não tem plural: *The furniture is old.* Um móvel é *a piece of furniture*.'],
    ['chaleira, jarro elétrico', 'Põe a água a ferver!', 'O bule é *teapot*.'],
    ['máquina de lavar roupa', 'A máquina de lavar roupa está na cozinha.'],
    ['aquecimento', 'Está frio. O aquecimento está ligado?'],
    ['ligar, acender', 'Pode acender a luz?', 'O pronome vai para o meio: *turn it on*. Ligar a alguém é *call*.'],

    ['desligar, apagar', 'Desliga a televisão e vai para a cama.'],
    ['avariado, partido', 'O elevador está avariado outra vez.', 'Serve para o que se partiu e para o que deixou de funcionar.'],
    ['arranjar, reparar', 'Pode arranjar a minha bicicleta?'],
    ['húmido', 'As paredes do quarto estão húmidas.'],
    ['barulhento', 'A nossa rua é muito barulhenta.'],

    ['andar; chão', 'O meu apartamento fica no segundo andar.', 'Contam-se como em Portugal: rés do chão é *ground floor*, primeiro andar é *first floor*.'],
    ['escadas', 'Cuidado nas escadas!'],
    ['lá em cima, no andar de cima', 'A casa de banho é lá em cima.', 'O contrário é *downstairs*.'],
    ['mudar-se; mover', 'Vamos mudar-nos para um apartamento maior.', 'Mudar de casa é *move*; mudar em geral é *change*.'],
    ['partilhar, dividir', 'Partilho a cozinha com dois estudantes.'],

    ['As despesas estão incluídas?', 'Oitocentas por mês? As despesas estão incluídas?', '*Bills* são as contas da água, da luz e do gás.'],
    ['Quando é que me posso mudar?', 'Adoro este apartamento! Quando é que me posso mudar?'],
    ['Posso dar uma vista de olhos?', 'Que apartamento tão bonito! Posso dar uma vista de olhos?'],
    ['O aquecimento não está a funcionar.', 'Bom dia, moro no apartamento quatro. O aquecimento não está a funcionar.', 'Para máquinas, «funcionar» é *work*.'],

    ['Em equipa que ganha não se mexe.', 'Uma chaleira nova? Em equipa que ganha não se mexe.', 'À letra: «Se não está avariado, não arranjes». *Ain’t* é *isn’t* em linguagem popular; fora de provérbios e canções, é melhor evitá-lo.'],

    ['casa (gíria)', 'Passa por minha casa mais logo.', 'Falso amigo: nada tem a ver com «gafe».'],
    ['duvidoso, manhoso', 'Aquele senhorio parece um bocado manhoso.', 'Também para objetos: *a dodgy kettle* é uma chaleira prestes a avariar.'],
  ],
  grammar: {
    title: 'Que: who, which, that. Demasiado e suficiente: too, enough',
    body: [
      'O nosso «que» divide-se: *who* para pessoas, *which* para coisas. *That* serve para ambas, sobretudo a falar: *the man who lives upstairs, the kettle that I bought*.',
      'O erro típico é *the man which*: para pessoas, só *who* ou *that*.',
      'Se a seguir vem outro sujeito, *that* pode cair, o que em português é impossível: *the flat (that) we saw* – «o apartamento que vimos». Para lugares há *where*: *the street where I live*.',
      '*Too* é «demasiado», e não «muito»: *It’s too noisy.* Com nomes: *too much noise, too many stairs*.',
      '*Enough* vem depois do adjetivo, mas antes do nome: *big enough, enough chairs*.',
    ],
  },
  gaps: [
    'O homem que vive no andar de cima é muito barulhento.',
    'Procuro um apartamento que não seja húmido.',
    'O apartamento é demasiado caro para mim.',
    'A cozinha não é suficientemente grande.',
    'Esta é a chaleira que não funciona.',
    'Temos cadeiras que cheguem para todos?',
    'Há demasiadas escadas!',
    'Aquela é a mulher que arranjou a minha máquina de lavar.',
    'Há demasiada mobília nesta sala.',
    'Esta é a rua onde eu vivia.',
    'Ele é demasiado novo para viver sozinho.',
    'As pessoas que partilham o apartamento são estudantes.',
  ],
  conversation: [
    'Entre! Este é o apartamento de que lhe falei.',
    'Pergunte quanto é a renda.',
    'Novecentas libras por mês. A água está incluída.',
    'Pergunte se o aquecimento também está incluído.',
    'Não, lamento. Mas a cozinha tem tudo o que é preciso.',
    'Diga que acha que a máquina de lavar está avariada.',
    'Ah, pois, eu arranjo-a antes de se mudar.',
    'Pergunte quem vive no andar de cima.',
    'Um homem que toca bateria. Mas só à noite.',
    'Recuse com delicadeza: para si, é demasiado barulhento.',
  ],
}
