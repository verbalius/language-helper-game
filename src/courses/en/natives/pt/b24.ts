import type { BlockPack } from '../../../../content/native.ts'

export const b24: BlockPack = {
  title: 'Se ao menos…',
  items: [
    ['erro, engano', 'Todos cometemos erros.', 'Usa-se com *make*, nunca *do*. «Por engano» é *by mistake*.'],
    ['arrepender-se de', 'Arrependo-me de ter vendido o meu carro antigo.', 'Leva logo a forma em *-ing*, sem preposição.'],
    ['aperceber-se, dar-se conta', 'Não me apercebi de que era tão tarde.', 'Não é «realizar», que se diz *carry out* ou, para um sonho, *fulfil*.'],
    ['culpa', 'Desculpe, a culpa foi minha.', 'Um erro numa conta é *mistake*, e falta de alguma coisa é *lack*.'],
    ['culpar, deitar as culpas a', 'Não me culpes pelo mau tempo!', '*I don’t blame you* – «eu compreendo-te».'],

    ['conselho, conselhos', 'Posso dar-te um conselho?', 'Não tem plural nem leva *an*. Um conselho é *a piece of advice*.'],
    ['avisar (de um perigo)', 'Eu bem te avisei sobre aquele cão!', 'Avisar no sentido de informar é *let someone know*.'],
    ['ignorar, não ligar a', 'Não lhe ligues.', 'É não fazer caso. Ignorar por não saber é *not know*.'],
    ['teimoso', 'Ele é tão teimoso como o pai.'],
    ['sábio, sensato', 'Foi uma decisão sensata.'],

    ['oportunidade', 'Não percas esta oportunidade!'],
    ['consequência', 'Todas as escolhas têm consequências.'],
    ['evitar', 'Evito conduzir à noite.', 'Leva a forma em *-ing*, nunca *to*.'],
    ['merecer', 'Mereces umas férias.'],
    ['senão, caso contrário', 'Despacha-te, senão chegamos atrasados.'],

    ['contar com, estar à espera de', 'Não estava à espera de te ver aqui!', '«Esperar» são três verbos: *wait* (na paragem), *hope* (desejar) e *expect* (achar que vai acontecer).'],
    ['aguentar-se, dar conta do recado', 'Como é que te aguentas com três miúdos?', 'Aquilo com que se lida vem com *with*: *cope with stress*.'],
    ['por fim, acabar por', 'Acabámos por encontrar as chaves.', 'Não é «eventualmente», que se diz *possibly*: aqui a coisa acontece mesmo.'],
    ['entretanto', 'Eu cozinho. Entretanto, podes descansar.'],
    ['infelizmente', 'Infelizmente, está esgotado.'],

    ['Se eu soubesse!', 'Estiveste em casa o dia todo? Se eu soubesse!'],
    ['A culpa não é tua.', 'Não chores. A culpa não é tua.'],
    ['Devias ter-me dito.', 'És alérgico a frutos secos? Devias ter-me dito.', 'A falar, *should have* encolhe para *should’ve*.'],
    ['Podia ter sido pior.', 'Só perdemos um saco. Podia ter sido pior.'],

    ['Não adianta chorar sobre leite derramado.', 'Chumbaste no exame, mas não adianta chorar sobre leite derramado.', 'É igual ao nosso.'],

    ['barraca, asneira', 'Desculpa a barraca com os bilhetes.', 'É um pouco grosseiro, sem ser palavrão. No trabalho, é mais seguro *mix-up*.'],
    ['totó, cabeça no ar', 'Deixei as chaves lá dentro. Sou mesmo totó!', 'Vem dos bonecos da televisão, os Marretas. Diz-se quase sempre a brincar.'],
  ],
  grammar: {
    title: 'Se eu tivesse sabido: o terceiro condicional e I wish',
    body: [
      'Para o que já não se pode mudar: *If* + *had* + particípio, *would have* + particípio: *If I had known, I would have come.* – «Se eu tivesse sabido, teria vindo».',
      'Na conversa dizemos «Se eu soubesse, tinha vindo». Em inglês, o passado pede sempre *had known*: *If I knew* é só para o presente.',
      '*Had* e *would* encolhem da mesma maneira, para *’d*: *If I’d known, I’d have come.* Antes de *have*, é *would*.',
      '*I wish* ou *If only* é «quem me dera» ou «se ao menos». Para o passado, com *had*: *I wish I had listened.* – «Quem me dera ter ouvido». Para o presente, com o passado simples: *I wish I had a garden.* – «Quem me dera ter um jardim».',
      '*Should have* é «devia ter»: *You should have called.* – «Devias ter ligado».',
      'Quando alguma coisa o irrita, diga *I wish… would*: *I wish it would stop raining!* – «Quem me dera que parasse de chover!»',
    ],
  },
  gaps: [
    'Se eu soubesse, tinha-te ligado.',
    'Se me tivesses dito, eu tinha ajudado.',
    'Quem me dera ter-te ouvido.',
    'Quem me dera ter mais tempo livre nestes dias.',
    'Se tivéssemos saído mais cedo, não tínhamos perdido o comboio.',
    'Quem me dera saber falar espanhol!',
    'Devias ter-me dito mais cedo.',
    'Se ela tivesse estudado mais, tinha passado.',
    'Não nos tínhamos perdido se tivéssemos levado um mapa.',
    'Está tanto frio! Quem me dera que fosse verão.',
    'O que terias feito no meu lugar?',
    'Arrependo-me de ter gastado tanto dinheiro.',
  ],
  conversation: [
    'Estás com péssimo aspeto! O que aconteceu?',
    'Diga que perdeu o avião.',
    'Oh, não! Mas eu avisei-te do trânsito!',
    'Reconheça: quem lhe dera ter ouvido o conselho.',
    'Se tivesses ido de comboio, tinhas chegado a horas.',
    'Diga que não estava à espera de tanto trânsito.',
    'Então, o que fizeste?',
    'Diga que acabou por comprar outro bilhete.',
    'Deve ter custado uma fortuna! Deixa lá, podia ter sido pior.',
    'Admita que a culpa foi sua.',
  ],
}
