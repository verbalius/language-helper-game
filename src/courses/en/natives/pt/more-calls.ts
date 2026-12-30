import type { MoreCallPack } from '../../../../content/native.ts'

export const MORE: Record<string, MoreCallPack[]> = {
  courier: [{
    intro: 'Liga-lhe um estafeta, mas não está em casa.',
    turns: [
      ['Olá, é o estafeta. Estou à sua porta, mas ninguém atende.', 'Desculpe, neste momento estou no trabalho.'],
      ['Há algum vizinho que possa ficar com ela?', 'Pode tentar no número nove.'],
      ['Acabei de tentar, também não estão. Deixo-a atrás do caixote do lixo?', 'Preferia que a trouxesse amanhã.'],
      ['Muito bem. Volto a passar entre as nove e as onze.', 'Ótimo, estou em casa a manhã toda.'],
      ['Ótimo. Então até amanhã. Obrigado!'],
    ],
  }],
  restaurant: [{
    intro: 'Tem mesa marcada para hoje, mas os planos mudaram.',
    turns: [
      ['«The Green Apron», boa noite!', 'Boa noite. Tenho uma reserva para hoje e preciso de a alterar.'],
      ['Sem problema. Em que nome está?', 'Está em nome de Olena, para as sete.'],
      ['Já encontrei. Então o que quer alterar?', 'Vamos ser seis em vez de quatro.'],
      ['Para seis, só consigo às oito e meia. É muito tarde?', 'Não, às oito e meia está bem.'],
      ['Ótimo. E vão precisar de uma cadeira de bebé?', 'Sim, por favor. Um de nós só tem dois anos.'],
      ['Está tratado. Até às oito e meia!'],
    ],
  }],
  day: [{
    intro: 'Liga-lhe a sua amiga Emma, que acabou de voltar de férias.',
    turns: [
      ['Olá! Já voltei! Tiveste saudades minhas?', 'Claro que tive! Como foram as férias?'],
      ['Ótimas, mas choveu a cântaros três dias. E tu, o que tens feito?', 'Nada de especial, sobretudo trabalhar.'],
      ['Coitado! Olha, trouxe-te uma coisa. Adivinha o quê!', 'É alguma coisa para comer?'],
      ['É! Uma caixa enorme de chocolates. Estás por cá no sábado?', 'Sim, passa por cá para um chá.'],
      ['Que bom! Levo o meu irmão? Está mortinho por te conhecer.', 'Claro, quantos mais, melhor!'],
      ['Ótimo, então até sábado! Adeus!'],
    ],
  }],
  haircut: [{
    intro: 'Tem um corte marcado, mas precisa de mudar o dia.',
    turns: [
      ['Olá, «The Cutting Room», fala a Amy.', 'Olá, tenho marcação para amanhã, mas não posso ir.'],
      ['Oh, que pena. Para que horas era?', 'Era para as dez e um quarto.'],
      ['Já o encontrei. Quer passar para a semana que vem?', 'Sim, pode ser na quarta?'],
      ['Quarta está calmo, por isso escolha: de manhã ou à tarde?', 'À tarde, por favor. Por volta das três?'],
      ['Fica às três. Como da última vez, ou quer mudar?', 'Como da última vez, por favor.'],
      ['Perfeito. Então até quarta. Fique bem!'],
    ],
  }],
  clinic: [{
    intro: 'Não se sente bem e liga para o centro de saúde.',
    turns: [
      ['Bom dia, centro de saúde de Park Road. Em que posso ajudar?', 'Queria ser visto por um médico hoje, por favor. Tenho febre.'],
      ['Coitado. Há quanto tempo se sente assim?', 'Desde segunda, e também me dói a garganta.'],
      ['Tomou alguma coisa?', 'Só paracetamol ontem à noite.'],
      ['E é alérgico a alguma coisa?', 'Que eu saiba, não.'],
      ['Certo, o Dr. Patel pode vê-lo às quatro e dez. Serve-lhe?', 'Sim, lá estarei. Obrigado.'],
      ['Ótimo. Agasalhe-se e beba muita água. Adeus!'],
    ],
  }],
  plumber: [{
    intro: 'Está sem aquecimento. Liga-lhe o técnico.',
    turns: [
      ['Boa tarde! Tem um problema com a caldeira, não é?', 'Sim, o aquecimento está desligado desde ontem à noite.'],
      ['Está bem. Há alguma luz acesa à frente?', 'Há uma vermelha, a piscar.'],
      ['Já tentou desligá-la e voltar a ligá-la?', 'Duas vezes, mas apaga-se sempre.'],
      ['Parece-me que é da pressão. Podia passar aí hoje ao fim da tarde.', 'Era ótimo. A que horas?'],
      ['Por volta das seis e meia. Mas só a deslocação são sessenta libras.', 'Está bem. Posso pagar com cartão?'],
      ['Claro que pode. Vista uma camisola e até logo!'],
    ],
  }],
  tshirt: [{
    intro: 'Tem uma T-shirt à venda. Liga alguém que procura um presente.',
    turns: [
      ['Olá, vi a sua T-shirt na Internet. É mesmo assim tão viva ao vivo?', 'É um pouco mais escura do que na fotografia.'],
      ['Não faz mal. É um presente para o meu filho. Tem doze anos. Servia-lhe?', 'Acho que sim. É um S.'],
      ['Perfeito. Foi muito usada?', 'Não, nunca. Ainda tem a etiqueta.'],
      ['Ótimo, fico com ela. Como quer que pague?', 'Em dinheiro é mais fácil, se puder ser.'],
      ['Por mim, tudo bem. Trabalho no centro. Onde lhe dá jeito?', 'À porta da biblioteca, à uma?'],
      ['À uma está perfeito. Sou o do casaco vermelho!'],
    ],
  }],
  flat: [{
    intro: 'Tem um apartamento arrendado. Liga-lhe a senhoria.',
    turns: [
      ['Olá, é a Sue, a sua senhoria. Está tudo bem com o apartamento?', 'Quase tudo, mas a janela da casa de banho não fecha.'],
      ['Outra vez! Vou pedir a alguém que veja isso. Quando está em casa?', 'Qualquer dia, depois das cinco.'],
      ['Certo, digo quinta. Ah, e a renda já foi paga? Não a vejo.', 'Que estranho. Enviei-a na segunda.'],
      ['Pode mandar-me uma captura de ecrã, só para eu verificar?', 'Claro, mando-lha já por mensagem.'],
      ['Obrigada, querido. E não faça barulho depois das onze, está bem?', 'Peço desculpa por isso. Não volta a acontecer.'],
      ['Ótimo. Depois digo-lhe alguma coisa sobre quinta. Até à próxima!'],
    ],
  }],
  internet: [{
    intro: 'A sua conta veio alta demais. A operadora liga-lhe de volta.',
    turns: [
      ['Boa tarde, ligo por causa da sua reclamação. Qual é o problema?', 'A minha fatura foi o dobro do habitual.'],
      ['Deixe-me ver. Tem à mão o número de cliente?', 'Um momento, está no topo da fatura.'],
      ['Estou a ver. Cobraram-lhe o canal de filmes. Subscreveu-o?', 'Não, nunca pedi isso.'],
      ['Peço imensa desculpa. Vou retirá-lo e devolver-lhe a diferença.', 'Obrigada. Quanto tempo demora?'],
      ['Chega dentro de cinco dias úteis. Posso ajudar em mais alguma coisa?', 'Não, é tudo. Obrigada.'],
      ['De nada. Continuação de um bom dia!'],
    ],
  }],
  fire: [{
    intro: 'Vê erva a arder junto a um caminho no bosque e liga para o 999.',
    turns: [
      ['Emergência. Que serviço: bombeiros, polícia ou ambulância?', 'Bombeiros! Há erva a arder junto ao caminho.'],
      ['Está bem. Vê alguma placa ou ponto de referência aí perto?', 'Há uma placa que diz «Lago, uma milha».'],
      ['Isso ajuda muito. De que tamanho é o fogo, mais ou menos?', 'Mais ou menos como um campo de ténis, e está a alastrar.'],
      ['Está sozinho ou há mais alguém consigo?', 'Somos três e estamos a afastar-nos dele.'],
      ['Muito bem. Continuem, afastem-se do fumo e não voltem atrás por nada.', 'Percebido. Fico com o telemóvel ligado.'],
      ['Muito bem. O primeiro carro chega dentro de dez minutos.'],
    ],
  }],
  lost: [{
    intro: 'Deixou a mochila no autocarro. Ligam-lhe da estação.',
    turns: [
      ['Olá, perdidos e achados da central de autocarros. Deixou uma mochila no número seis?', 'Deixei, sim! É azul.'],
      ['Hoje recebemos duas azuis. O que tem a sua?', 'Uma camisola, um livro e uma garrafa de água.'],
      ['Nesta há um livro em ucraniano. Diz-lhe alguma coisa?', 'Sim, é meu! Que alívio!'],
      ['Pode vir buscá-la até às nove da noite.', 'Hoje não consigo. Estão abertos amanhã?'],
      ['A partir das sete da manhã. Fica atrás do balcão, com o seu nome.', 'Ótimo, passo aí antes do trabalho.'],
      ['De nada. Não se esqueça de trazer um documento. Adeus!'],
    ],
  }],
  interview: [{
    intro: 'Já foi à entrevista. Ligam-lhe da empresa.',
    turns: [
      ['Olá, tenho boas notícias. Gostaríamos de lhe oferecer o lugar.', 'Que maravilha! Muito obrigada.'],
      ['Primeiro há três meses à experiência. Está de acordo?', 'Sim, tudo bem. O salário é o que falámos?'],
      ['É, mais vinte e cinco dias de férias. Quando poderia começar?', 'Tenho de dar um mês de pré-aviso.'],
      ['Não há problema nenhum. Pode enviar-me por e-mail uma cópia do passaporte?', 'Claro, faço isso hoje à tarde.'],
      ['Excelente. Ligue-me se tiver alguma dúvida.', 'Assim farei. Estou ansiosa por começar.'],
      ['Nós também. Bem-vinda à equipa!'],
    ],
  }],
  scam: [{
    intro: 'Um homem diz que a sua encomenda está retida.',
    turns: [
      ['Bom dia, ligo dos correios. A sua encomenda está presa na alfândega.', 'Que encomenda? Não estou à espera de nada.'],
      ['É do estrangeiro, talvez um presente. Só falta pagar uma taxa de duas libras.', 'E como é que pagava isso?'],
      ['Mando-lhe um link por mensagem. É só pôr lá os dados do cartão.', 'Nunca ponho os dados do cartão em links desses.'],
      ['Se não for paga hoje, lamento, mas a encomenda será destruída!', 'Então vou perguntar aos correios aqui da zona.'],
      ['Lá não sabem de nada, este é um departamento especial…', 'Então não é dos correios. Adeus.'],
      ['Não, espere, minha senhora, por favor!'],
    ],
  }],
}
