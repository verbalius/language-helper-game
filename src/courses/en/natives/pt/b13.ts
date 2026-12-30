import type { BlockPack } from '../../../../content/native.ts'

export const b13: BlockPack = {
  title: 'Alguma vez…?',
  items: [
    ['viagem', 'Como correu a sua viagem à Escócia?', '*Travel* é viajar em geral; uma viagem concreta é *a trip*.'],
    ['no estrangeiro, para o estrangeiro', 'A minha irmã vive no estrangeiro.', 'Sem preposição: *go abroad*.'],
    ['cultura', 'Adoro conhecer outras culturas.'],
    ['experiência', 'Foi uma experiência maravilhosa.', 'A experiência de laboratório é *experiment*.'],
    ['aventura', 'A vida com ele é uma aventura.'],

    ['montanha', 'Há neve na montanha.'],
    ['subir, escalar', 'Subimos até ao cimo.', 'O *b* final não se lê.'],
    ['ilha', 'A Grã-Bretanha é uma grande ilha.', 'O *s* não se lê.'],
    ['nadar', 'Aprendi a nadar aos cinco anos.', '*Swim – swam – swum*.'],
    ['voar, ir de avião', 'Amanhã vamos de avião para Itália.', '*Fly – flew – flown*.'],

    ['comida', 'A comida aqui é mesmo boa.'],
    ['experimentar, provar; tentar', 'Prove este queijo, é ótimo.'],
    ['estranho, esquisito', 'Ouvi um barulho estranho.', '*Strange* é esquisito; *stranger* é um desconhecido.'],
    ['famoso', 'Esta ponte é famosa.'],
    ['visitar', 'Visitámos três museus num só dia.'],

    ['partir, quebrar', 'Cuidado, não parta isso!', '*Break – broke – broken*. «Partir» de viagem é *leave*.'],
    ['agora mesmo, acabar de', 'Acabei de ver o seu irmão.', '«Acabar de» + infinitivo diz-se *have just* + particípio.'],
    ['já (numa afirmação)', 'Já paguei.'],
    ['ainda (não); já (numa pergunta)', 'Já está pronto?', 'Vem no fim da frase. *Not yet* é «ainda não».'],
    ['alguma vez', 'Alguma vez cozinha?'],

    ['Já alguma vez esteve em Londres?', 'O seu inglês é ótimo! Já alguma vez esteve em Londres?', 'Depois de *have been*, o lugar leva *to*, e não *in*.'],
    ['Nunca ouvi falar disso.', 'Haggis? Nunca ouvi falar disso.'],
    ['E como é que foi?', 'Nadou no mar no inverno? E como é que foi?'],
    ['Valeu a pena.', 'Os bilhetes foram caros, mas valeu a pena.'],

    ['Gato escaldado de água fria tem medo.', 'Não lhe volto a emprestar dinheiro. Gato escaldado de água fria tem medo.', 'À letra: «Uma vez mordido, duas vezes tímido».'],

    ['entusiasmadíssimo, em pulgas', 'Amanhã vamos para Itália. Estou em pulgas!', 'À letra «a zumbir», como uma abelha.'],
    ['horrível, péssimo', 'A comida no avião era horrível.'],
  ],
  grammar: {
    title: 'A experiência: present perfect',
    body: [
      '*Have / has* + particípio: *I have tried, she has flown*. A falar, abrevia-se: *I’ve tried, she’s flown*.',
      'Parece o nosso «tenho feito», mas não é: *I’ve been to Scotland* quer dizer «Já estive na Escócia», e não «Tenho estado».',
      'Quando se diz a data (*yesterday, last year, in May*), usa-se o passado simples: *I went to Scotland last year.* Em português, «estive» serve para os dois casos.',
      '*Ever* é o «alguma vez» das perguntas. Com *never* não há segunda negação: *I’ve never tried it.*',
      '*Just* e *already* vêm antes do particípio, *yet* vem no fim: *I’ve already eaten. I haven’t eaten yet.*',
      '*She’s been to Paris*: foi e já voltou. *She’s gone to Paris*: foi e ainda lá está.',
    ],
  },
  gaps: [
    'Já alguma vez provou peixe frito com batatas fritas?',
    'Nunca nadei no mar.',
    'Ela já visitou três países.',
    'No ano passado fomos a Espanha.',
    'Ele acabou de partir uma chávena.',
    'Ainda não acabei.',
    'Nunca estive no estrangeiro.',
    'Eles não estão cá, foram para casa.',
    'Perdeu as chaves?',
    'Vi este filme ontem.',
    'Ela ainda não me ligou.',
    'Já alguma vez esteve numa ilha?',
  ],
  conversation: [
    'Acabei de voltar da Escócia. Já lá estiveste?',
    'Diga que nunca lá esteve.',
    'Tens de ir! Subimos uma montanha à chuva.',
    'Mostre-se surpreendido e pergunte como foi.',
    'Frio e molhado, mas lindo. E provámos haggis!',
    'Diga que nunca ouviu falar disso.',
    'É um prato escocês famoso. Estranho, mas bom.',
    'Pergunte se tiraram fotografias.',
    'Centenas! Mas parti o telemóvel.',
    'Lamente e pergunte quando é que isso aconteceu.',
  ],
}
