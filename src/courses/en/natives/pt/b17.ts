import type { BlockPack } from '../../../../content/native.ts'

export const b17: BlockPack = {
  title: 'À procura de emprego',
  items: [
    ['currículo', 'Envie-nos o seu currículo por e-mail.', 'Lê-se «si-vi». *Curriculum* é o programa de um curso.'],
    ['candidatura', 'Recebemos duzentas candidaturas.'],
    ['candidatar-se', 'Candidatei-me a dez empregos.', 'A um lugar é *apply for*; a uma empresa, *apply to*. Sem «se».'],
    ['entrevista', 'Tenho uma entrevista amanhã.'],
    ['empregador, patrão', 'O meu último patrão era muito justo.', 'Não confunda: *employee* é o empregado.'],

    ['competência, aptidão', 'Saber cozinhar é uma competência útil.'],
    ['licenciatura, curso superior', 'Ela tem uma licenciatura em História.', '*Degree* é também o grau: *twenty degrees*.'],
    ['formação', 'A empresa oferece formação gratuita.', 'Falso amigo: *formation* não é formação profissional.'],
    ['de confiança, fiável', 'Ele nunca se atrasa, é de confiança.'],
    ['gerir; conseguir', 'Ela gere uma equipa de dez pessoas.', '*I managed to do it* é «Consegui fazê-lo».'],

    ['salário, ordenado', 'O salário é bom, mas trabalha-se muitas horas.'],
    ['ganhar (dinheiro a trabalhar)', 'Quanto ganha uma enfermeira?', 'Ganhar um jogo ou um prémio é *win*.'],
    ['a tempo inteiro', 'Procuro um emprego a tempo inteiro.', '«A tempo parcial» é *part-time*.'],
    ['turno', 'Esta semana estou no turno da noite.'],
    ['disponível', 'Está disponível na segunda-feira?'],

    ['carreira', 'Ele começou a carreira num banco.'],
    ['contratar', 'Contrataram dois cozinheiros novos.', 'Também é alugar: *hire a car*.'],
    ['despedir-se (do emprego); deixar', 'Despedi-me na semana passada.', 'É sair por vontade própria. O passado é igual: *quit*.'],
    ['desde', 'Vivo aqui desde maio.'],
    ['recentemente, ultimamente', 'Tem visto o Tom ultimamente?'],

    ['O que é que faz na vida?', 'Muito prazer! O que é que faz na vida?'],
    ['Estou à procura de emprego.', 'Acabei de me mudar para cá e estou à procura de emprego.'],
    ['Quando é que pode começar?', 'Gostamos do seu currículo. Quando é que pode começar?'],
    ['Nós entramos em contacto.', 'Obrigado por ter vindo. Nós entramos em contacto.', 'Depois de uma entrevista, ainda não é um «sim».'],

    ['Roma e Pavia não se fizeram num dia.', 'A sua carreira ainda agora começou. Roma e Pavia não se fizeram num dia.', 'À letra: «Roma não foi construída num dia».'],

    ['trabalho duro', 'Construir casas é trabalho duro.', 'Há também o verbo: *She’s been grafting all week.*'],
    ['ser despedido, ir para a rua', 'Ele foi para a rua por dormir no trabalho.', 'À letra: «receber o saco».'],
  ],
  grammar: {
    title: 'Present perfect continuous, for e since',
    body: [
      '*Have / has been* + *-ing* é o que começou antes e ainda dura: *I’ve been working here for two years.* Em português basta o presente: «Trabalho aqui há dois anos».',
      '*For* corresponde a «há» com uma duração: *for three months*. *Since* é «desde»: *since May, since I was ten*.',
      'O erro típico é traduzir à letra: *I work here since May*. O certo é *I’ve been working here since May*.',
      'O nosso «há» também pode ser *ago*: *I’ve worked here for two years* – «trabalho aqui há dois anos»; *I started two years ago* – «comecei há dois anos».',
      '*Know, be, have* («ter») não costumam levar *-ing*: *I’ve known her for years.* – «Conheço-a há anos».',
      'Serve também para explicar um resultado à vista: *I’m tired. I’ve been cleaning all day.* – «Estive a limpar o dia todo».',
    ],
  },
  gaps: [
    'Trabalho aqui há cinco anos.',
    'Ela é professora desde 2015.',
    'Estamos à espera há duas horas.',
    'Há quanto tempo anda a aprender inglês?',
    'Ele anda à procura de emprego desde maio.',
    'Conheço-a há dez anos.',
    'Eles vivem em Londres desde janeiro.',
    'Está a chover desde esta manhã.',
    'Estou cansado. Estive a conduzir o dia todo.',
    'Ela tem o mesmo chefe há anos.',
    'O que é que tem feito ultimamente?',
    'Ele gere a loja desde os vinte anos.',
  ],
  conversation: [
    'Bom dia. Porque é que se candidatou a este emprego?',
    'Diga que tem as competências certas e que gosta de trabalhar com pessoas.',
    'Há quanto tempo trabalha em lojas?',
    'Diga que há três anos.',
    'E neste momento está a trabalhar?',
    'Diga que não: despediu-se em maio e desde então tem estado a estudar.',
    'O emprego é a tempo inteiro, com alguns turnos à noite.',
    'Diga que isso não é problema.',
    'Ótimo. Tem alguma pergunta?',
    'Pergunte qual é o salário.',
  ],
}
