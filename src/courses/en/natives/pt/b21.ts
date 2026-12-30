import type { BlockPack } from '../../../../content/native.ts'

export const b21: BlockPack = {
  title: 'Nas notícias',
  items: [
    ['notícias', 'As notícias nunca são boas.', 'Apesar do *-s*, é singular: *the news is*. Uma notícia é *a piece of news*.'],
    ['governo', 'O governo mudou de ideias.'],
    ['eleições', 'Quem ganhou as eleições?', 'Umas eleições contam como uma só: *an election*.'],
    ['votar', 'Voto sempre, mesmo à chuva.', '«Votar em» é *vote for*, não *vote in*.'],
    ['cidadão, cidadã', 'Ela tornou-se cidadã britânica no ano passado.'],

    ['lei', 'É contra a lei.', 'O curso de Direito também é *law*.'],
    ['crime; criminalidade', 'Não há muita criminalidade aqui.'],
    ['público', 'Hoje os transportes públicos são gratuitos.', 'Atenção: em Inglaterra, uma *public school* é um colégio privado e caro.'],
    ['justo', 'Não é justo!', 'Roupa justa é *tight*.'],
    ['noticiar; participar (à polícia)', 'Já participou isso à polícia?'],

    ['greve', 'Os maquinistas estão em greve.'],
    ['protestar, manifestar-se', 'Estão a protestar contra a nova lei.', 'No verbo, o acento cai em *-test*. No nome, *a protest*, cai em *pro-*.'],
    ['apoiar', 'A maioria das pessoas apoia os enfermeiros.', 'Não é «suportar», que é *stand* ou *put up with*. No desporto: *Who do you support?* – «De que clube és?»'],
    ['recusar(-se)', 'Ele recusou-se a responder à pergunta.'],
    ['liberdade', 'Lutaram pela nossa liberdade.'],

    ['pobreza', 'Muitas famílias vivem na pobreza.'],
    ['guerra', 'Quando é que a guerra vai acabar?'],
    ['afirmar, alegar', 'Ele alega que estava em casa.', 'Não é «reclamar», que é *complain*. Quem diz *claims* dá a entender que não está provado.'],
    ['segundo, de acordo com', 'Segundo a rádio, vai nevar.', 'Só para os outros. Para si próprio, diga *in my opinion*.'],
    ['quase', 'Quase metade do país votou.'],

    ['Já sabes a novidade?', 'Já sabes a novidade? Vão fechar a biblioteca!'],
    ['O que está a acontecer?', 'Há polícia por todo o lado. O que está a acontecer?'],
    ['Não se fala noutra coisa nas notícias.', 'Como é que não sabes? Não se fala noutra coisa nas notícias.'],
    ['Não acredito!', 'Ganhámos as eleições? Não acredito!'],

    ['Não há fumo sem fogo.', 'Ele diz que é tudo mentira, mas não há fumo sem fogo.', 'É igual ao nosso.'],

    ['de boca aberta, pasmado', 'Fiquei de boca aberta quando eles ganharam.', '*Gob* é uma palavra rude para «boca» e *smack* é «dar uma palmada»: como se levasse uma na boca.'],
    ['disparates, tretas', 'Não leias isso. É um disparate pegado!', 'À letra, «lixo». Também é «mau»: *a rubbish film*, *I’m rubbish at maths*.'],
  ],
  grammar: {
    title: 'Discurso indireto: «ele disse que…»',
    body: [
      'Depois de *said*, o verbo recua um passo no tempo, tal como em português: *I’m tired.* – *She said she was tired.*, «Ela disse que estava cansada».',
      'O passado e o *perfect* passam a *had* + particípio: *He said he had seen it.* – «Ele disse que tinha visto».',
      '*Will* passa a *would* e *can* a *could*: *We’ll help.* – *They said they would help.*, «Disseram que ajudavam».',
      '«Dizer» são dois verbos. *Say* é só dizer; *tell* é dizer a alguém, e esse alguém vem logo a seguir, sem *to*: *He said it was late. He told me it was late.*',
      'Nas perguntas, a ordem é a normal, e «se» é *if*: *She asked where I lived. He asked if I was ready.*',
      'O nosso «disse-me para esperar» é *tell* ou *ask* + pessoa + *to*: *She told me to wait.*',
      'O «que» pode cair, e na conversa cai quase sempre: *She said (that) she was tired.*',
    ],
  },
  gaps: [
    'Ela disse que estava cansada.',
    'Ele disse-me que o banco estava fechado.',
    'Disseram que a greve tinha acabado.',
    'O governo disse que ajudaria toda a gente.',
    'Ele disse que sabia falar três línguas.',
    'Ela perguntou-me onde é que eu morava.',
    'Perguntei-lhe se ela estava pronta.',
    'Ele disse que já tinha votado.',
    'O médico disse-me para ficar em casa.',
    'Eles disseram que não sabiam a resposta.',
    'Ele perguntou-me se eu apoiava a greve.',
    'Ela disse que não havia comboios, por isso fui a pé.',
  ],
  conversation: [
    'Já sabes a novidade? Vai haver greve dos comboios.',
    'Mostre surpresa e pergunte quem lhe disse isso.',
    'Não se fala noutra coisa nas notícias. Disseram que começava na segunda-feira.',
    'Pergunte quanto tempo vai durar.',
    'Quase uma semana, segundo a rádio.',
    'Diga que apoia os maquinistas.',
    'Eu também, mas será justo para os passageiros?',
    'Conte o que eles disseram: que não tinham escolha.',
    'Talvez. E o governo?',
    'Diga que se recusou a pagar-lhes mais.',
  ],
}
