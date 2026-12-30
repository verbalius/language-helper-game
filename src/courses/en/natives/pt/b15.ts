import type { BlockPack } from '../../../../content/native.ts'

export const b15: BlockPack = {
  title: 'Sentimentos',
  items: [
    ['sentimento, sensação', 'É uma sensação maravilhosa.'],
    ['amar, adorar', 'Amo-te.', 'Também para coisas: *I love this song!*'],
    ['odiar, detestar', 'Detesto levantar-me cedo.'],
    ['gostar de, apreciar (uma experiência)', 'Gostou do filme?', 'Sem preposição, e com o verbo em *-ing*: *I enjoy cooking.*'],
    ['entusiasmado', 'As crianças estão entusiasmadas com a viagem.', 'Falso amigo: raramente é «excitado». É estar contente à espera de algo.'],

    ['discussão, zanga', 'Tivemos uma discussão por causa de dinheiro.', 'Falso amigo: na conversa é quase sempre uma zanga. E *discussion* é uma simples troca de ideias.'],
    ['zangado', 'Está zangado comigo?', 'Com alguém é *angry with*; por causa de alguma coisa, *angry about*.'],
    ['pedir desculpa', 'Ele pediu desculpa pelo atraso.'],
    ['perdoar', 'Por favor, perdoe-me.', '*Forgive – forgave – forgiven*.'],
    ['abraço', 'Dá-me um abraço!'],

    ['triste', 'Porque é que está tão triste?'],
    ['chorar', 'Choro sempre nos casamentos.'],
    ['só, solitário', 'Ele sente-se só na grande cidade.', '*Alone* é sem companhia; *lonely* é quem sofre com isso.'],
    ['preocupar-se', 'Não se preocupe, está tudo bem.', 'Sem «se»: *I worry*, e não *I worry myself*.'],
    ['assustado, com medo', 'Tenho medo de aranhas.', '«Ter medo de» é *be scared of*, com *be* e não *have*.'],

    ['segredo', 'Sabe guardar um segredo?'],
    ['surpresa', 'Que bela surpresa!'],
    ['ciumento; invejoso', 'Vai a Itália? Que inveja!', 'Serve para os ciúmes e para a inveja.'],
    ['orgulhoso', 'Tenho muito orgulho na minha filha.', '«Ter orgulho em» é *be proud of*.'],
    ['envergonhado, atrapalhado', 'Esqueci-me do nome dele. Fiquei tão envergonhado!'],

    ['O que é que o preocupa?', 'Vejo que está triste. O que é que o preocupa?', 'Entre amigos, *What’s up?* é mais comum, mas também pode ser só um «olá».'],
    ['Não se preocupe com isso.', 'Partiu uma chávena? Não se preocupe com isso.'],
    ['Não o queria magoar.', 'Peço imensa desculpa, não o queria magoar.', '*Mean to* é fazer de propósito, ter intenção.'],
    ['Anime-se!', 'Anime-se! Amanhã é outro dia.'],

    ['Quem o feio ama, bonito lhe parece.', 'O que é que ela vê nele? Quem o feio ama, bonito lhe parece.', 'À letra: «O amor é cego».'],

    ['destroçado, muito desiludido', 'Perdemos o jogo. Estou destroçado.', 'À letra «estripado», como um peixe.'],
    ['todo contente, radiante', 'Ela está toda contente com o novo emprego.'],
  ],
  grammar: {
    title: 'Bored ou boring? Doing ou to do?',
    body: [
      '*-ed* é o que a pessoa sente, *-ing* é o que provoca o sentimento: *I’m bored, because the film is boring.*',
      'Em português, «aborrecido» serve para os dois, por isso cuidado: *I’m boring* quer dizer «Sou um chato»; «Estou aborrecido» é *I’m bored*.',
      'Depois de *enjoy, finish, mind* vem *-ing*: *I enjoy cooking.* Nós usamos o infinitivo: «Gosto de cozinhar».',
      'Depois de *want, need, hope, decide, promise* vem *to*: *I want to apologise.*',
      'Depois de *love, like, hate, start* servem os dois: *I love swimming. I love to swim.*',
      'Depois de preposição é sempre *-ing*: *I’m scared of flying. Sorry for being late.*',
    ],
  },
  gaps: [
    'O filme era tão aborrecido que adormeci.',
    'Ela gosta de cozinhar para os amigos.',
    'Quero pedir-lhe desculpa.',
    'Ficámos surpreendidos com a notícia.',
    'Ele espera encontrar um novo emprego.',
    'Tenho medo de andar de avião.',
    'Interessa-se por música?',
    'Já acabou de escrever o e-mail?',
    'Foi um dia muito cansativo.',
    'Preciso de falar com alguém.',
    'Desculpe o atraso.',
    'As crianças estão mesmo entusiasmadas com a festa.',
  ],
  conversation: [
    'Pareces triste. O que é que se passa?',
    'Diga que teve uma discussão com a sua irmã.',
    'Oh, não! O que é que aconteceu?',
    'Explique que se esqueceu do aniversário dela e que ela se zangou.',
    'Estou a ver. Queres ligar-lhe?',
    'Diga que quer pedir desculpa, mas tem medo.',
    'Toda a gente erra. Ela vai perdoar-te.',
    'Pergunte se ele acha mesmo que sim.',
    'Acho! E leva-lhe umas flores.',
    'Agradeça e diga que ela gosta de receber surpresas.',
  ],
}
