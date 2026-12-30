import type { BlockPack } from '../../../../content/native.ts'

export const b12: BlockPack = {
  title: 'Como é que eles são?',
  items: [
    ['alto (de estatura)', 'O seu filho é muito alto!', 'Para pessoas, árvores e prédios. Montanhas e preços são *high*.'],
    ['altura', 'Temos a mesma altura.', 'Rima com *white*.'],
    ['cabelo', 'Ela tem o cabelo comprido e escuro.'],
    ['olhos', 'Ele tem os olhos da mãe.', 'Com partes do corpo usa-se o possessivo: *my eyes*, e não *the eyes*.'],
    ['bonito, lindo', 'Que fotografia tão bonita!', 'De um homem diz-se antes *handsome* ou *good-looking*.'],

    ['sorriso', 'Ela tem um sorriso encantador.'],
    ['parecer (à vista), ter ar de', 'Hoje parece cansado.', 'Com adjetivo, sem *like*: *You look tired.*'],
    ['parecer, dar a impressão', 'Ele parece simpático.'],
    ['tímido', 'Não seja tímido, entre!'],
    ['ambos, os dois', 'Os meus dois irmãos vivem em Londres.'],

    ['caráter, feitio; personagem', 'Ele tem um caráter forte.'],
    ['bondoso, amável', 'É muito amável da sua parte.'],
    ['honesto, sincero', 'Seja sincero: gosta?', 'O *h* não se lê, por isso *an honest man*.'],
    ['educado, bem-educado', 'O empregado foi muito educado.', '*Educated* é quem tem estudos; quem tem boas maneiras é *polite*.'],
    ['paciente', 'É preciso ser paciente com as crianças.'],

    ['inteligente, esperto', 'O seu cão é tão esperto!'],
    ['preguiçoso', 'Tenho preguiça de cozinhar.'],
    ['malcriado, mal-educado', 'É má educação apontar para as pessoas.', 'Falso amigo: não é «rude» no sentido de tosco.'],
    ['confiar em', 'Confio em si.', 'Sem preposição: *I trust you.*'],
    ['suficientemente, bastante', 'Ele ainda não tem idade para conduzir.', 'Lê-se «ináf» e vem depois do adjetivo: *old enough*.'],

    ['Como é que ela é? (de feitio)', 'Não conheço a sua chefe. Como é que ela é?', 'Nada tem a ver com gostar: responde-se *She’s kind.*'],
    ['Como é que ele é fisicamente?', 'Vou buscar o Tom à estação. Como é que ele é fisicamente?'],
    ['Ela sai à mãe.', 'A Anna é alta e inteligente. Sai à mãe.'],
    ['Ele é divertido.', 'Convide também o Jack, ele é divertido.', '*Fun* é quem nos diverte; *funny* é quem nos faz rir.'],

    ['Quem vê caras não vê corações.', 'Ele parece severo, mas é muito bondoso. Quem vê caras não vê corações.', 'À letra: «Não julgues um livro pela capa».'],

    ['atrevido, descarado', 'Comeste o meu bolo? Seu atrevido!', 'Diz-se muito a brincar. *A cheeky drink* é aquele copo que não devíamos beber, mas apetece.'],
    ['chique, fino, betinho', 'Ela vive numa zona chique de Londres.', '*A posh accent* é o sotaque da classe alta.'],
  ],
  grammar: {
    title: 'Mais alto, o mais alto: comparar',
    body: [
      'Aos adjetivos curtos junta-se *-er* e *-est*: *tall – taller – the tallest*. O *-y* final passa a *-i-*: *lazy – lazier – the laziest*.',
      'Só os compridos fazem como em português, com *more* e *the most*: *more patient, the most beautiful*. Nunca as duas coisas juntas: não *more taller*.',
      '«Do que» é *than*: *She’s taller than me.* – «Ela é mais alta do que eu».',
      'Irregulares: *good – better – the best*, *bad – worse – the worst*, *far – further – the furthest*.',
      '«Tão… como» é *as … as*: *He’s as tall as his father.* «Não tão… como» é *not as … as*.',
      'No superlativo, a ordem é outra: «a pessoa mais bondosa» é *the kindest person*, com o adjetivo antes do nome.',
    ],
  },
  gaps: [
    'O meu irmão é mais alto do que eu.',
    'É a praia mais bonita do país.',
    'O inglês dela é melhor do que o meu.',
    'Ele é a pessoa mais preguiçosa do escritório.',
    'Ela é mais velha do que o marido.',
    'É mais paciente do que o seu pai.',
    'Foi o pior dia da minha vida.',
    'A Anna é tão alta como a mãe.',
    'Hoje está mais calor do que ontem.',
    'O livro é mais aborrecido do que o filme.',
    'Ela é a pessoa mais bondosa que conheço.',
    'O meu novo emprego fica mais longe de casa do que o antigo.',
  ],
  conversation: [
    'Então, como é a tua nova vizinha?',
    'Diga que é bondosa, mas um pouco tímida.',
    'E como é ela fisicamente?',
    'Responda: é mais alta do que eu.',
    'Mais alta do que tu? E também é mais velha?',
    'Diga que não, que têm a mesma idade.',
    'É mais simpática do que o teu último vizinho?',
    'Diga: claro, ele era o pior!',
    'É verdade! Era o homem mais malcriado da rua.',
    'Acrescente que ele fazia mais barulho do que um comboio.',
  ],
}
