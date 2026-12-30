import type { BlockPack } from '../../../../content/native.ts'

export const b20: BlockPack = {
  title: 'Ecrãs e aparelhos',
  items: [
    ['ecrã', 'Parti outra vez o ecrã.'],
    ['palavra-passe', 'Esqueci-me outra vez da palavra-passe.'],
    ['ficheiro', 'Onde é que guardaste o ficheiro?'],
    ['site', 'O site deles é mesmo lento.'],
    ['pesquisar, procurar', 'Procurei um voo mais barato.', 'Leva *for* antes daquilo que se procura. *Search my bag*, sem *for*, é «revistar a minha mala».'],

    ['bateria; pilha', 'A minha bateria só dura meio dia.', 'O instrumento musical é *drums*.'],
    ['carregador', 'Emprestas-me o teu carregador?'],
    ['dispositivo, aparelho', 'Por favor, desliguem todos os aparelhos.'],
    ['ligar(-se) (a uma rede ou aparelho)', 'Não se liga à impressora.', '«Ligar» tem várias traduções: *turn on* um aparelho, *call* uma pessoa, *connect* à rede.'],
    ['sem fios', 'Perdi um dos meus auscultadores sem fios.'],

    ['aplicação', 'Agora há uma aplicação para tudo.'],
    ['atualizar', 'Tenho de atualizar o telemóvel.', 'No verbo, o acento cai em *-date*. No nome, *an update*, cai em *up-*.'],
    ['descarregar', 'Descarrega o mapa antes de ires.', 'O contrário, carregar para a rede, é *upload*.'],
    ['apagar', 'Não apagues essa fotografia!'],
    ['bloquear, ir abaixo (computador)', 'O meu portátil foi abaixo durante a reunião.', 'De carro, é ter um acidente: *He crashed his car.*'],

    ['responder (a uma mensagem)', 'Ela nunca responde às minhas mensagens.', 'Leva *to*, como o nosso «responder a». Mas *answer* não: *answer a question*.'],
    ['inventar', 'Quem inventou a internet?'],
    ['na internet, online', 'Compro quase tudo na internet.'],
    ['útil', 'É uma aplicação mesmo útil.', 'O contrário é *useless*.'],
    ['como deve ser', 'O som não está a funcionar como deve ser.'],

    ['Não está a funcionar.', 'Ajudas-me com a impressora? Não está a funcionar.'],
    ['Já experimentou desligar e voltar a ligar?', 'Bloqueou? Já experimentou desligar e voltar a ligar?', 'É o primeiro conselho de qualquer informático e, por isso, uma piada conhecida.'],
    ['Estou quase sem bateria.', 'Ligo-te mais tarde. Estou quase sem bateria.', 'À letra, a bateria «está prestes a morrer». *Be about to* – «estar prestes a».'],
    ['Qual é a palavra-passe do wi-fi?', 'Que café tão giro! Qual é a palavra-passe do wi-fi?'],

    ['A necessidade aguça o engenho.', 'Ele arranjou os óculos com um clipe. A necessidade aguça o engenho.', 'À letra: «A necessidade é a mãe da invenção».'],

    ['avariado, a falhar', 'A televisão está outra vez a falhar.'],
    ['lei de Murphy', 'Só vai abaixo quando estou ocupado. É a lei de Murphy!', 'A palavra *sod*, sozinha, é um pouco grosseira, mas toda a gente diz isto.'],
  ],
  grammar: {
    title: 'A voz passiva: «foi apagado»',
    body: [
      'Forma-se como em português, com *be* e o particípio: *The file was deleted.* – «O ficheiro foi apagado».',
      'O inglês usa-a muito mais. Onde dizemos «Fala-se inglês» ou «Roubaram-me o telemóvel», diz-se *English is spoken* e *My phone was stolen*.',
      'O particípio nunca muda: *it was made, they were made*. Só *be* mostra o tempo: *is made* (é feito), *was made* (foi feito), *will be made* (será feito), *has been made* (já foi feito).',
      'Para o que está a acontecer, *is being*: *My phone is being repaired.* – «O meu telemóvel está a ser arranjado».',
      'Depois de *can, must, should* vem *be*: *It can be fixed.* – «Pode ser arranjado».',
      '«Por» é *by*: *It was made by a student.*',
    ],
  },
  gaps: [
    'O primeiro e-mail foi enviado em 1971.',
    'Todas as minhas fotografias foram apagadas sem querer.',
    'Quando foi inventado o telefone?',
    'A aplicação é atualizada todos os meses.',
    'Roubaram-me o telemóvel no autocarro.',
    'Estes telemóveis são feitos na China.',
    'Não se preocupe, os seus ficheiros foram guardados.',
    'O site foi feito por um estudante.',
    'A sua palavra-passe tem de ser mudada hoje.',
    'Vai estar arranjado até sexta-feira.',
    'Aqui fala-se inglês.',
    'O meu portátil está a ser arranjado neste momento.',
  ],
  conversation: [
    'O que se passa? Pareces zangado.',
    'Diga que o seu portátil bloqueou outra vez.',
    'Oh, não! Já experimentaste desligar e voltar a ligar?',
    'Diga que sim, mas que continua sem funcionar como deve ser.',
    'Quando é que foi atualizado pela última vez?',
    'Diga que acha que foi atualizado ontem.',
    'O problema deve ser esse. Foi apagado algum ficheiro?',
    'Diga que não, que ficou tudo guardado na internet.',
    'Ainda bem! Eu dou uma vista de olhos, mas preciso do carregador.',
    'Entregue o carregador: a bateria está mesmo a acabar.',
  ],
}
