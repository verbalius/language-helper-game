import type { BlockPack } from '../../../../content/native.ts'

export const b23: BlockPack = {
  title: 'Defender uma ideia',
  items: [
    ['opinião', 'Ninguém te pediu a opinião.', '«Na minha opinião» é *in my opinion*.'],
    ['ideia, argumento (o que se quer dizer)', 'Nisso tens alguma razão.', '*Get to the point!* – «Vai direto ao assunto!»'],
    ['razão, motivo', 'Dá-me uma boa razão.', '«Ter razão» não usa esta palavra: é *be right*.'],
    ['questão, problema', 'O problema aqui não é o dinheiro.'],
    ['na verdade, por acaso', 'Por acaso, até é barato.', 'Não é «atualmente», que se diz *currently* ou *nowadays*. Também suaviza uma discordância: *Actually, I don’t agree.*'],

    ['discutir', 'Não vamos discutir por causa de dinheiro.', 'É zangar-se ou defender uma posição. Discutir um assunto com calma é *discuss*.'],
    ['convencer', 'Convenceste-me!'],
    ['provas, indícios', 'Há alguma prova disso?', 'Não tem plural. Uma prova é *a piece of evidence*.'],
    ['óbvio', 'A resposta é óbvia.'],
    ['admitir, reconhecer', 'Admito que estava enganado.'],

    ['vantagem', 'A maior vantagem é o preço.', 'Na conversa, «prós e contras» é *pros and cons*.'],
    ['desvantagem', 'A única desvantagem é o barulho.'],
    ['embora', 'Embora seja pequeno, é acolhedor.', 'Não exige conjuntivo: o verbo fica como está.'],
    ['no entanto', 'É um apartamento giro. No entanto, é caro.', 'É um pouco formal. Na conversa diz-se mais *but*.'],
    ['enquanto, ao passo que', 'Eu adoro chá, ao passo que ele o detesta.'],

    ['discordar', 'Desculpe, mas discordo.', 'É um verbo, por isso não leva *am*: *I disagree*.'],
    ['sugerir', 'Sugiro esperar até segunda-feira.', 'Leva a forma em *-ing*, nunca *to*.'],
    ['ponderar, pensar em', 'Já pensou em mudar de casa?', 'Também leva *-ing*.'],
    ['acordo com cedências, meio-termo', 'No fim, chegámos a um meio-termo.', 'Não é um «compromisso» na agenda, que se diz *appointment*, nem um compromisso assumido, que é *commitment*.'],
    ['razoável', 'Parece-me um preço razoável.'],

    ['Percebo o seu ponto de vista.', 'Percebo o seu ponto de vista, mas agora é tarde.'],
    ['Não podia estar mais de acordo.', '– É caríssimo. – Não podia estar mais de acordo.', 'Apesar da negativa, é um acordo total, como em português.'],
    ['Depende.', '– É melhor arrendar ou comprar? – Depende.', '«Depende de» é *depends on*, não *of*.'],
    ['Cada um fica na sua.', 'Assim ficamos aqui a noite toda. Cada um fica na sua.', 'À letra: «Vamos concordar em discordar».'],

    ['Todas as histórias têm dois lados.', 'Fala primeiro com ele. Todas as histórias têm dois lados.', 'Aconselha a ouvir as duas partes antes de julgar.'],

    ['em cheio, na mouche', 'O teu conselho acertou em cheio.', 'Mas *bang on about something* é «não se calar com alguma coisa».'],
    ['está bem, é justo', 'Estás cansado? Está bem, vamos para casa.', 'Aceita-se o argumento do outro, mesmo sem concordar.'],
  ],
  grammar: {
    title: 'Embora, no entanto, apesar de',
    body: [
      '*Although* é «embora», mas sem conjuntivo: *Although it was late, we stayed.* – «Embora fosse tarde, ficámos».',
      '*Despite* é «apesar de», com um nome ou a forma em *-ing*: *despite the rain, despite being tired*. O «de» já lá está dentro, por isso não leva *of*. Só *in spite of*, que quer dizer o mesmo, o tem.',
      '*However*, «no entanto», começa uma frase nova e leva vírgula: *It’s small. However, it’s cheap.*',
      '*Whereas*, «ao passo que», compara dois lados: *I’m tidy, whereas he isn’t.*',
      'Para concordar: *I agree with you. You’re right about that.* «Estar de acordo» é um só verbo, sem *am*.',
      'Um britânico discorda com jeitinho: *I see your point, but… That’s true, but… I’m not sure about that.* A última quer muitas vezes dizer «não».',
    ],
  },
  gaps: [
    'Embora estivesse a chover, fomos dar um passeio.',
    'Apesar da chuva, fomos dar um passeio.',
    'O apartamento é minúsculo. No entanto, fica perto da estação.',
    'Ela adora a cidade, ao passo que eu prefiro o campo.',
    'Apesar de estar cansada, ela ajudou-nos.',
    'Concordo inteiramente consigo.',
    'Sugiro fazer uma pequena pausa.',
    'Na minha opinião, é demasiado arriscado.',
    'Tem razão quanto ao preço.',
    'É pequeno, mas, por outro lado, é barato.',
    'Já pensou em encontrar um novo emprego?',
    'Depende do tempo que fizer.',
  ],
  conversation: [
    'Na minha opinião, deviam proibir os carros no centro da cidade.',
    'Diga que percebe o ponto de vista, mas que discorda.',
    'A sério? O ar ficava tão mais limpo!',
    'Diga que é verdade, mas que nem toda a gente pode andar a pé.',
    'Podiam ir de autocarro.',
    'Responda que, apesar dos novos autocarros, demora uma hora.',
    'Está bem, é justo. Então o que sugere?',
    'Sugira fechar o centro aos fins de semana.',
    'Por acaso, é um meio-termo muito razoável.',
    'Diga que fica contente por estarem de acordo.',
  ],
}
