import type { BlockPack } from '../../../../content/native.ts'

export const b18: BlockPack = {
  title: 'Papelada e dinheiro',
  items: [
    ['formulário, impresso', 'Este formulário tem quatro páginas!'],
    ['preencher', 'Preencha só a primeira página.'],
    ['assinar', 'Leia antes de assinar.'],
    ['assinatura', 'Esta assinatura é sua?', 'Só a de um documento. A assinatura de uma revista ou de um serviço é *subscription*.'],
    ['morada', 'Qual é a sua morada nova?', 'Escreve-se com dois *d*.'],

    ['passaporte', 'O meu passaporte caduca em maio.'],
    ['prova, comprovativo', 'Tem um comprovativo de morada?', '*Proof of address* costuma ser uma conta da luz ou uma carta do banco em seu nome.'],
    ['provar (que é verdade)', 'Consegue provar que é seu?', 'Provar comida é *taste* e provar roupa é *try on*.'],
    ['oficial', 'Hoje recebi uma carta oficial.'],
    ['válido', 'O seu bilhete não é válido hoje.'],

    ['conta (no banco)', 'Não tenho nada na conta.', 'A conta que se paga é *bill*.'],
    ['empréstimo', 'Pedimos um empréstimo para o carro.'],
    ['pedir emprestado', 'Empresta-me a sua caneta?', 'Quem recebe é que faz a ação: *Can I borrow…?* é, à letra, «Posso pedir emprestado…?»'],
    ['emprestar', 'Podes emprestar-me dez libras?'],
    ['dever (dinheiro)', 'Quanto lhe devo?', 'Só para dívidas. O «dever» dos conselhos é *should*.'],

    ['câmara municipal, autarquia', 'É a câmara que trata dos parques.', '*Council tax* é o imposto municipal que paga quem mora em cada casa.'],
    ['imposto', 'Esse preço é sem imposto?'],
    ['prazo, data-limite', 'O prazo acaba esta sexta-feira.'],
    ['legal', 'É legal estacionar aqui?'],
    ['necessário', 'Ligue-me se for necessário.', 'Um *c* e dois *s*.'],

    ['Desculpe incomodar.', 'Desculpe incomodar. A fila é esta?'],
    ['Pode soletrar, por favor?', 'Não percebi o seu nome. Pode soletrar, por favor?'],
    ['Infelizmente, não.', '– Posso pagar com cartão? – Infelizmente, não.', 'Aqui ninguém tem medo: *I’m afraid* suaviza uma má notícia, como o nosso «receio que não».'],
    ['Onde é que assino?', 'Parece-me tudo bem. Onde é que assino?'],

    ['Grão a grão enche a galinha o papo.', 'Levo sempre almoço de casa. Grão a grão enche a galinha o papo.', 'À letra: «Cuida dos tostões, que as libras cuidam de si próprias».'],

    ['trabalheira, chatice', 'Mudar de banco é cá uma trabalheira!', 'Também há o verbo: *Stop faffing about!* – «Deixa-te de engonhar!»'],
    ['nota de dez libras', 'Emprestas-me dez libras?', 'Cinco libras são *a fiver*. Uma libra é *a quid*, que não muda no plural: *twenty quid*.'],
  ],
  grammar: {
    title: 'Perguntas educadas e indiretas',
    body: [
      '*Could you…?* é o nosso «Podia…?»: *Could you help me?* Para pedir licença, diz-se *Could I…?* ou, mais formal, *May I…?*',
      'A um desconhecido, uma pergunta direta pode soar brusca. Mete-se dentro de outra: *Do you know…? Could you tell me…?*',
      'Lá dentro, a ordem é a de uma frase normal: *Where is the bank?*, mas *Do you know where the bank is?* O verbo fica depois do sujeito, ao contrário de «Sabe onde é o banco?»',
      '*Do, does, did* desaparecem e o verbo volta a ter a sua terminação: *When does it open?*, mas *Do you know when it opens?*',
      'Sem palavra interrogativa, usa-se *if*, tal como o nosso «se»: *Do you know if it’s open?*',
      'Depois de *Would you mind…?* vem a forma em *-ing*: *Would you mind waiting?* Para dizer que sim, responde-se *Not at all*, «de modo nenhum», porque a pergunta é «Importa-se de…?»',
    ],
  },
  gaps: [
    'Podia ajudar-me com este formulário, por favor?',
    'Sabe se o banco está aberto hoje?',
    'Podia dizer-me onde é o elevador?',
    'Posso ver o seu passaporte, por favor?',
    'Sabe a que horas fecha o banco?',
    'Importa-se de assinar aqui?',
    'Sabe quanto custa?',
    'Importa-se que eu peça a sua caneta emprestada?',
    'Queria saber quando termina o prazo.',
    'Podia falar com o gerente, por favor?',
    'Sabe onde é que ele mora?',
    'Podia dizer-me onde devo assinar?',
  ],
  conversation: [
    'Bom dia! Em que posso ajudar?',
    'Diga que quer abrir uma conta.',
    'Com certeza. Posso ver o seu passaporte?',
    'Entregue o passaporte e pergunte se precisa de mais alguma coisa.',
    'Sim, também precisamos de um comprovativo de morada.',
    'Pergunte se chega uma carta da câmara municipal.',
    'Chega, sim. Agora, podia preencher este formulário?',
    'Peça uma caneta emprestada.',
    'Aqui tem. E preciso da sua assinatura aqui.',
    'Pergunte com delicadeza quando chega o cartão.',
  ],
}
