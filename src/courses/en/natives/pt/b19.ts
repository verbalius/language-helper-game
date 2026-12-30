import type { BlockPack } from '../../../../content/native.ts'

export const b19: BlockPack = {
  title: 'Na cozinha',
  items: [
    ['receita (de cozinha)', 'É a receita da minha avó.', 'A receita do médico é *prescription*.'],
    ['refeição', 'Fazemos sempre uma refeição juntos.'],
    ['farinha', 'Há farinha por todo o chão!', 'Lê-se exatamente como *flower*, «flor».'],
    ['cebola', 'As cebolas fazem-me sempre chorar.'],
    ['acrescentar, juntar', 'Agora junte o leite devagar.'],

    ['forno', 'O bolo ainda está no forno.'],
    ['tacho; frigideira', 'Cuidado, a frigideira está quente!', 'Para distinguir: *saucepan* é o tacho e *frying pan* a frigideira.'],
    ['cozer (em água); ferver', 'Coza os ovos durante seis minutos.'],
    ['fritar', 'Primeiro, frite a cebola.'],
    ['cozer no forno', 'A minha vizinha faz o pão em casa.', 'Só para pão, bolos e coisas assim. Assar carne é *roast*.'],

    ['faca', 'Esta faca não corta nada.', 'O *k* não se lê. O plural é *knives*.'],
    ['colher', 'Preciso de uma colher limpa.'],
    ['prato', 'Põe os pratos na mesa.', 'Só a loiça. Um prato típico é *dish*.'],
    ['picar, cortar em pedaços', 'Pica a cebola, por favor.'],
    ['misturar', 'Misture os ovos com a farinha.'],

    ['provar (comida); saber a', 'Prova isto! Falta sal?', '*It tastes good* – «sabe bem». *It tastes of garlic* – «sabe a alho».'],
    ['fresco', 'O pão é fresco, desta manhã.', 'Só no sentido de acabado de fazer ou colher. Tempo fresco é *cool*.'],
    ['cru', 'Este frango ainda está cru!'],
    ['picante', 'Esta sopa é muito picante?'],
    ['delicioso', 'Estava delicioso, obrigado!', 'Não se diz *very delicious*: a palavra já é forte.'],

    ['Serve-te!', 'Há muito bolo. Serve-te!', 'A várias pessoas: *Help yourselves!*'],
    ['Queres uma mãozinha?', 'Pareces atarefado. Queres uma mãozinha?', 'À letra, «Posso dar-te uma mão?», tal como nós dizemos.'],
    ['Cheira tão bem!', 'O que estás a cozinhar? Cheira tão bem!'],
    ['Estou cheio, obrigado.', '– Mais batatas? – Estou cheio, obrigado.'],

    ['Panela em que muitos mexem, ou sai insossa ou salgada.', 'Todos fora da cozinha! Panela em que muitos mexem, ou sai insossa ou salgada.', 'À letra: «Cozinheiros a mais estragam o caldo». Muitas vezes diz-se só o início: *Too many cooks…*'],

    ['comida, paparoca', 'A comida deste pub é mesmo boa.', '*Grub’s up!* – «Está na mesa!» No Norte e na Escócia também se diz *scran*.'],
    ['enfiar (em algum lado)', 'Enfia isso no forno e pronto.'],
  ],
  grammar: {
    title: 'Quanto? Some, any, much, many',
    body: [
      '*Some* é «algum, uns» nas afirmações: *We’ve got some eggs.* Nas perguntas e negativas usa-se *any*: *Have we got any milk? There isn’t any milk.* Em português, muitas vezes nem o traduzimos: «Há leite? Não há leite».',
      'Para oferecer ou pedir, usa-se *some* também na pergunta: *Would you like some tea? Could I have some water?*',
      '*Many* é «muitos, muitas», para o que se conta (*many eggs*). *Much* é «muito, muita», para o que não se conta (*much sugar*).',
      'Nas afirmações, em vez dos dois, diz-se quase sempre *a lot of*: *We’ve got a lot of eggs, a lot of sugar.*',
      '*A few* é «alguns» (*a few onions*) e *a little* é «um pouco de» (*a little salt*). Sem o *a*, já é «pouco»: *very little time*.',
      'Em inglês não se contam *bread, money, advice, news*: não têm plural nem levam *a*. «Um conselho» é *some advice* ou *a piece of advice*.',
    ],
  },
  gaps: [
    'Temos farinha, por isso vamos fazer um bolo.',
    'Já não há cebolas.',
    'Quanto açúcar quer?',
    'Quantos ovos há?',
    'Quer mais sopa?',
    'Só um pouco de leite, por favor.',
    'Sei algumas receitas fáceis.',
    'Temos pão em casa?',
    'Não ponhas sal a mais.',
    'Temos muito pouco tempo antes do jantar.',
    'Há pratos a mais na mesa.',
    'Desculpe, não há café.',
  ],
  conversation: [
    'Bem, vamos fazer um bolo! De que precisamos?',
    'Diga que precisam de farinha e de alguns ovos.',
    'Ovos temos, mas não vejo farinha nenhuma.',
    'Pergunte se há alguma no armário.',
    'Ah, sim, está aqui! E agora?',
    'Peça para misturar a farinha com os ovos.',
    'Já está! Junto o açúcar?',
    'Diga que sim, mas que não ponha demasiado.',
    'Tem um aspeto delicioso! Já posso provar?',
    'Diga que ainda não, que ainda está cru.',
  ],
}
