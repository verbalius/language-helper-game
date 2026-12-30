import type { CallPack } from '../../../../content/native.ts'

export const CALLS: Record<string, CallPack> = {
  courier: {
    title: 'O estafeta', intro: 'Está à espera de uma encomenda. Liga-lhe um número desconhecido.',
    turns: [
      ['Boa tarde, é do apartamento doze? Tenho uma encomenda para si.', 'Sim, é esse mesmo. Onde está?'],
      ['Estou cá fora, mas a porta está fechada à chave e a campainha não funciona.', 'Desculpe, vou já descer.'],
      ['Ótimo. Vai ter de assinar, por isso traga um documento.', 'O passaporte serve?'],
      ['O passaporte é perfeito. Há elevador ou deixo a caixa aqui em baixo?', 'Deixe-a aí, por favor. Eu levo-a para cima.'],
      ['Sem problema. Até já!'],
    ],
  },
  restaurant: {
    title: 'Mesa no restaurante', intro: 'Liga para um restaurante para reservar uma mesa para quatro no sábado.',
    turns: [
      ['Boa tarde, «A Velha Casa dos Barcos», em que posso ajudar?', 'Boa tarde, queria reservar uma mesa para sábado.'],
      ['Com certeza. Quantas pessoas são e a que horas?', 'Somos quatro, às sete e meia.'],
      ['Infelizmente, às sete e meia estamos cheios. Tenho às oito e um quarto.', 'Às oito e um quarto está bem.'],
      ['Ótimo. Alguém tem alguma alergia que devamos saber?', 'Sim, um de nós não pode comer frutos secos.'],
      ['Vou anotar. Em que nome fica, por favor?', 'Olena. O, L, E, N, A.'],
      ['Muito bem, está reservado. Só guardamos as mesas quinze minutos, por isso não se atrasem!'],
    ],
  },
  day: {
    title: 'Uma amiga: como correu o dia', intro: 'Liga-lhe a sua amiga Emma, só para conversar.',
    turns: [
      ['Olá! Como correu o teu dia?', 'Nada mal, mas estou mesmo cansado.'],
      ['Eu também. Perdi o autocarro e tive de vir a pé até casa, à chuva!', 'Oh não! Molhaste-te?'],
      ['Fiquei encharcada! Estou a fazer um chá. Já jantaste?', 'Ainda não. Vou fazer uma sopa.'],
      ['Esquece a sopa! Vou encomendar uma piza. Queres vir cá a casa?', 'Adorava! Levo alguma coisa?'],
      ['Só o carregador que te emprestei na semana passada, por favor.', 'Claro, levo o carregador.'],
      ['Boa! Até já, então. Tchau, tchau!'],
    ],
  },
  haircut: {
    title: 'Marcar um corte de cabelo', intro: 'Liga para um cabeleireiro para marcar um corte.',
    turns: [
      ['Bom dia, cabeleireiro Snips. Em que posso ajudar?', 'Bom dia, queria marcar um corte de cabelo, por favor.'],
      ['Com certeza. Já cá esteve antes?', 'Não, é a primeira vez.'],
      ['Ótimo. Posso encaixá-lo na quinta às dez ou na sexta às quatro e meia.', 'Sexta às quatro e meia, por favor.'],
      ['E é só aparar, ou quer algo diferente?', 'É só aparar, mas um pouco mais curto atrás.'],
      ['Sem problema. Pode dar-me o nome e um número?', 'É Sasha. Pode usar este número.'],
      ['Está marcado, Sasha. São dezoito libras, e ligue-nos, por favor, se não puder vir!'],
    ],
  },
  clinic: {
    title: 'Consulta médica', intro: 'Ligam-lhe do centro de saúde por causa da sua consulta de quinta-feira.',
    turns: [
      ['Bom dia, fala do consultório. É por causa da sua consulta de quinta-feira.', 'Bom dia. Há algum problema?'],
      ['Infelizmente, a médica teve de se ausentar. Podemos passar para segunda?', 'Segunda pode ser, mas só de manhã.'],
      ['Tenho às nove e um quarto ou às dez para as onze.', 'Às nove e um quarto, por favor.'],
      ['Está marcado. É para uma análise ao sangue, por isso não coma nada depois da meia-noite.', 'Então não posso tomar o pequeno-almoço?'],
      ['Exatamente, só água. E traga uma lista dos comprimidos que toma.', 'Está bem, vou apontá-los.'],
      ['Perfeito. Então até segunda. As melhoras!'],
    ],
  },
  plumber: {
    title: 'O canalizador', intro: 'Chamou um canalizador porque há um cano a pingar na cozinha. Estão a ligar-lhe de volta.',
    turns: [
      ['Boa tarde, é o Dave, o canalizador. Deixou-me uma mensagem sobre uma fuga?', 'Sim, é um cano debaixo do lava-loiça.'],
      ['Certo. Já fechou a água?', 'Não, não sei onde se faz isso.'],
      ['Costuma haver uma torneira debaixo do lava-loiça ou ao pé da porta da rua.', 'Já a encontrei! Está atrás do caixote do lixo.'],
      ['Ótimo, rode no sentido dos ponteiros do relógio até parar. Hoje não consigo ir, mas amanhã passo aí logo de manhã.', '«Logo de manhã» é a que horas?'],
      ['Por volta das oito. A deslocação são sessenta libras, e as peças são à parte.', 'Está bem. Posso pagar com cartão?'],
      ['Pode. Por agora, ponha um balde por baixo, e até amanhã de manhã.'],
    ],
  },
  tshirt: {
    title: 'Vender uma T-shirt', intro: 'Tem uma T-shirt à venda num site de anúncios. Liga-lhe um comprador.',
    turns: [
      ['Olá! Ligo por causa da T-shirt que está a vender. Ainda está disponível?', 'Sim, ainda está à venda.'],
      ['Boa. Que tamanho é? No anúncio não diz.', 'É um M, mas é bastante larga.'],
      ['E em que estado está? Tem manchas ou buracos?', 'Está como nova. Só a usei duas vezes.'],
      ['Pede dez libras, não é? Aceitava sete?', 'Sete não, mas podia fazer por oito.'],
      ['Vá lá, oito. Pode enviá-la pelo correio, ou vou aí buscá-la?', 'Podemos encontrar-nos amanhã na estação?'],
      ['Claro, pode ser. Estou lá às seis e levo dinheiro. Até amanhã!'],
    ],
  },
  flat: {
    title: 'Arrendar um apartamento', intro: 'Liga por causa de um anúncio de um apartamento para arrendar.',
    turns: [
      ['Estou, fala a Sarah.', 'Boa tarde, ligo por causa do apartamento que anunciou.'],
      ['Ah, sim, o T2. Tem havido muita procura. É só para si?', 'Não, é para mim e para o meu marido.'],
      ['E têm animais? O senhorio é bastante rigoroso com isso.', 'Não, não temos animais.'],
      ['Ainda bem. São novecentos e cinquenta por mês, sem despesas, e pedimos cinco semanas de renda como caução.', 'Então o gás e a eletricidade são à parte?'],
      ['Exatamente, e o imposto municipal. Tenho uma visita livre amanhã depois do trabalho, se quiser ver.', 'Podemos ir às seis e meia?'],
      ['Fica às seis e meia. Mando-lhe a morada por mensagem. Ligue-me se se atrasar.'],
    ],
  },
  internet: {
    title: 'A operadora de internet', intro: 'Liga-lhe a sua operadora com uma «proposta fantástica».',
    turns: [
      ['Boa tarde! Falo com o titular do contrato?', 'Sim, sou eu. De que se trata?'],
      ['Oferecemos-lhe o dobro da velocidade por apenas mais três libras por mês.', 'E de quanto tempo é o contrato?'],
      ['São vinte e quatro meses, mas os primeiros três são por nossa conta.', 'É demasiado tempo. Fico com o que tenho.'],
      ['Compreendo. E neste momento está satisfeito com o serviço?', 'Nem por isso. À noite está sempre a falhar.'],
      ['Lamento. Posso enviar um técnico para verificar a linha. Quarta de manhã dá-lhe jeito?', 'Quarta não, mas quinta dava.'],
      ['Então quinta. Ele liga meia hora antes de chegar. Boa noite!'],
    ],
  },
  fire: {
    title: 'Incêndio na floresta', intro: 'Vê fogo na floresta e liga para o 999.',
    turns: [
      ['Emergência. De que serviço precisa?', 'Bombeiros, por favor. O bosque está a arder!'],
      ['Bombeiros, diga. Onde é o fogo exatamente?', 'Junto à estrada principal, a cerca de uma milha da aldeia.'],
      ['Vê chamas, ou só fumo?', 'As duas coisas. As chamas estão cada vez mais altas.'],
      ['Há alguém em perigo? Há casas por perto?', 'Há duas casas, mas não vejo ninguém.'],
      ['Certo, já vai uma equipa a caminho. E o senhor, está a uma distância segura?', 'Sim, afastei-me bem do fumo.'],
      ['Muito bem. Mantenha-se longe e com o telemóvel ligado, para o caso de termos de lhe ligar. Obrigada por nos avisar!'],
    ],
    lesson: 'No Reino Unido, o número de emergência é o 999, e o 112 também funciona. Primeiro perguntam de que serviço precisa: responda «Fire, please». Diga onde é o fogo e se há casas ou pessoas por perto, e afaste-se para um lugar seguro. Não tente apagar um incêndio florestal sozinho.',
  },
  lost: {
    title: 'Encontraram a sua carteira', intro: 'Perdeu a carteira. Liga-lhe uma desconhecida.',
    turns: [
      ['Boa tarde, não me conhece, mas acho que encontrei a sua carteira. Perdeu alguma?', 'Perdi, sim! Onde a encontrou?'],
      ['Estava caída no passeio, mesmo em frente à farmácia. Só para ter a certeza, de que cor é?', 'É castanha, com um fecho.'],
      ['É essa mesma! Estou a trabalhar até às seis. Pode passar cá a buscá-la?', 'Claro. Onde trabalha?'],
      ['Na padaria ao lado dos correios. Pergunte pela Linda.', 'Estou aí em vinte minutos, Linda.'],
      ['Não tenha pressa, ela não foge! Os seus cartões ainda estão todos lá dentro.', 'Nem sei como lhe agradecer!'],
      ['Ora, deixe-se disso, não foi nada. Até já!'],
    ],
  },
  interview: {
    title: 'Convite para uma entrevista', intro: 'Enviou o seu currículo. Ligam-lhe da empresa.',
    turns: [
      ['Boa tarde. Vimos o seu currículo e gostávamos de o conhecer. Tem alguma disponibilidade esta semana?', 'Sim, a qualquer hora a partir de quarta.'],
      ['Que tal quinta às três? Se pudesse chegar dez minutos antes, era ótimo.', 'Por mim, está bem. Estarei aí às dez para as três.'],
      ['Posso perguntar porque saiu do último emprego?', 'A empresa fechou no fim do ano.'],
      ['Compreendo. Aqui trabalhamos por turnos, incluindo um ou outro fim de semana. Isso seria um problema?', 'Não, desde que saiba com antecedência.'],
      ['Teria a escala com um mês de antecedência. E que salário tinha em mente?', 'Preferia falar disso pessoalmente.'],
      ['Claro. Envio-lhe os pormenores e as indicações por e-mail. Até breve, teremos muito gosto em conhecê-lo!'],
    ],
  },
  scam: {
    title: 'Chamada «do banco»', intro: 'Liga-lhe um homem que diz ser do seu banco.',
    turns: [
      ['Boa tarde, ligo do departamento de fraudes do seu banco. Detetámos uma atividade invulgar na sua conta.', 'Que tipo de atividade?'],
      ['Alguém tentou enviar novecentas libras para o estrangeiro. Por acaso foi o senhor?', 'Não, eu não enviei nada.'],
      ['Então temos de bloquear isso já. Vai receber um código por mensagem. Leia-mo, por favor.', 'Não dou códigos a ninguém por telefone.'],
      ['Mas se desligar agora, perde tudo! Não há tempo a perder!', 'Vou desligar e ligar eu para o banco.'],
      ['Não vale a pena, as nossas linhas estão todas ocupadas…', 'Então vou ao balcão pessoalmente. Adeus.'],
      ['Espere, não desligue!'],
    ],
    lesson: 'Era um burlão. Um banco verdadeiro nunca lhe pede um código recebido por mensagem. Desligue e ligue diretamente para o banco, para o número que está no cartão.',
  },
}
