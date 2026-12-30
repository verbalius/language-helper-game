import type { BlockPack } from '../../../../content/native.ts'

export const b10: BlockPack = {
  title: 'O tempo e os planos',
  items: [
    ['tempo (meteorológico)', 'Hoje está um tempo ótimo.', 'Só o estado do tempo. O tempo que passa é *time*.'],
    ['chuva', 'Não gosto de andar à chuva.'],
    ['sol', 'Vamos sentar-nos ao sol.'],
    ['vento', 'Hoje o vento está muito forte.'],
    ['neve', 'As crianças estão a brincar na neve.'],

    ['nuvem', 'Olhe para aquela nuvem preta enorme!'],
    ['guarda-chuva', 'Leve um guarda-chuva, está a chover.'],
    ['molhado', 'Tenho os sapatos molhados.'],
    ['casaco comprido, sobretudo', 'Vista o casaco, está frio.'],
    ['vestir, usar (roupa)', 'Ela veste-se sempre de preto.', 'É trazer a roupa no corpo. O gesto de vestir é *put on*. Passado: *wore*; particípio: *worn*.'],

    ['primavera', 'O jardim é lindo na primavera.'],
    ['verão', 'Vamos à praia todos os verões.'],
    ['outono', 'Chove muito no outono.', 'Os americanos dizem *fall*; os britânicos, só *autumn*.'],
    ['inverno', 'No inverno anoitece cedo.'],
    ['quente (agradável), ameno', 'Está calor suficiente para comer lá fora.', '*Warm* é agradável; *hot* já é muito quente.'],

    ['plano', 'Tem planos para sábado?'],
    ['ficar', 'Hoje quero ficar na cama.'],
    ['esperar (ter esperança)', 'Espero que não chova.', 'Esperar pelo autocarro é *wait*.'],
    ['amanhã', 'Até amanhã!'],
    ['talvez', 'Talvez ele esteja no trabalho.', 'Não pede conjuntivo: *Maybe he’s at work.*'],

    ['Como está o tempo?', 'Está em Londres? Como está o tempo?', 'O *like* aqui não é «gostar»: a pergunta é «como é?».'],
    ['Está a chover a potes!', 'Não saia agora, está a chover a potes!'],
    ['Depende do tempo.', 'À praia? Talvez. Depende do tempo.', 'Depois de *depend* vem *on*, e não *of*.'],
    ['Bom fim de semana!', 'Até segunda. Bom fim de semana!'],

    ['Há males que vêm por bem.', 'Perdi o comboio, mas encontrei o Tom. Há males que vêm por bem.', 'À letra: «Todas as nuvens têm um forro de prata».'],

    ['fresquinho, frio', 'Está fresquinho esta manhã.'],
    ['chapéu de chuva (informal)', 'Não te esqueças do chapéu de chuva!', 'É a forma familiar de *umbrella*.'],
  ],
  grammar: {
    title: 'Planos para o futuro: be going to',
    body: [
      '*Be going to* + verbo corresponde ao nosso «ir» + infinitivo: *I’m going to stay at home.* – «Vou ficar em casa».',
      'Só muda o *be*: *I am, he is, we are going to*. Não basta *I go to stay*: é preciso *be* e *going*.',
      'Na negativa junta-se *not*; na pergunta, o *be* passa para a frente: *She isn’t going to come. Are you going to wear a coat?*',
      'Serve também para o que está prestes a acontecer, porque já se vê: *Look at that cloud! It’s going to rain.*',
      'O sujeito nunca falta, nem com o tempo: «Vai chover» é *It’s going to rain*.',
      'A falar, *going to* soa muitas vezes a *gonna*. Por escrito, só entre amigos.',
    ],
  },
  gaps: [
    'Olhe para aquelas nuvens! Vai chover.',
    'Vou ficar em casa.',
    'Ela vai comprar um casaco novo.',
    'O que é que vai vestir amanhã?',
    'Eles vão viajar este verão?',
    'Não vamos esperar.',
    'Esta noite não vai nevar.',
    'Ele vai ver os amigos na primavera.',
    'Hoje não vou cozinhar.',
    'Amanhã vai estar calor?',
    'Eles vão vender a casa no outono.',
    'Vai perder o autocarro!',
  ],
  conversation: [
    'Tens planos para amanhã?',
    'Diga que vai à praia.',
    'À praia? Já viste como vai estar o tempo?',
    'Pergunte se vai chover.',
    'Vai, e o vento vai ser muito forte.',
    'Diga que então vai levar um guarda-chuva.',
    'Um guarda-chuva com este vento? Boa sorte!',
    'Diga que talvez fique em casa.',
    'Ou vem a minha casa. Vou fazer um bolo.',
    'Mostre-se contente e pergunte a que horas deve ir.',
  ],
}
