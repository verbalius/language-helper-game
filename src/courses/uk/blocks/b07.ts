import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(7)

export const b07: Block = {
  id: 7,
  level: 2,
  title: 'Na cozinha',
  words: [
    word('yizha', 'noun', 'ї́жа', 'comida', 'Ї́жа вже на столі́.', 'A comida já está na mesa.'),
    word('snidanok', 'noun', 'сніда́нок', 'pequeno-almoço', 'Сніда́нок гото́вий!', 'O pequeno-almoço está pronto!'),
    word('obid', 'noun', 'обі́д', 'almoço', 'На обі́д у нас борщ.', 'Para o almoço temos borche.'),
    word('vecheria', 'noun', 'вече́ря', 'jantar', 'Вече́ря була́ ду́же смачна́.', 'O jantar estava muito bom.'),
    word('borshch', 'noun', 'борщ', 'borche, sopa de beterraba', 'Ма́ма ва́рить борщ.', 'A mãe está a fazer borche.', { note: 'O prato mais querido da Ucrânia. Come-se com *смета́на*, natas azedas.' }),

    word('yaitse', 'noun', 'яйце́', 'ovo', 'Я їм яйце́ на сніда́нок.', 'Como um ovo ao pequeno-almoço.'),
    word('maslo', 'noun', 'ма́сло', 'manteiga', 'Хліб з ма́слом, будь ла́ска.', 'Pão com manteiga, por favor.'),
    word('sil', 'noun', 'сіль', 'sal', 'Де сіль?', 'Onde está o sal?', { note: 'É feminino.' }),
    word('tsybulia', 'noun', 'цибу́ля', 'cebola', 'Я не люблю́ цибу́лю.', 'Não gosto de cebola.'),
    word('varenyk', 'noun', 'варе́ник', 'pastel cozido e recheado', 'Варе́ники з карто́плею – моя́ улю́блена ї́жа.', 'Os pastéis cozidos com batata são a minha comida preferida.', { note: 'Pede-se quase sempre no plural: *варе́ники*.' }),

    word('yisty', 'verb', 'ї́сти', 'comer', 'Що ти їси́?', 'O que estás a comer?'),
    word('hotuvaty', 'verb', 'готува́ти', 'cozinhar, preparar', 'Сього́дні готу́є та́то.', 'Hoje cozinha o pai.'),
    word('rizaty', 'verb', 'рі́зати', 'cortar', 'Я рі́жу хліб.', 'Estou a cortar o pão.'),
    word('myty', 'verb', 'ми́ти', 'lavar', 'Хто ми́є по́суд?', 'Quem lava a loiça?'),
    word('stil', 'noun', 'стіл', 'mesa', 'Стіл вели́кий, мі́сця бага́то.', 'A mesa é grande, há muito lugar.'),

    word('lozhka', 'noun', 'ло́жка', 'colher', 'Да́йте, будь ла́ска, ло́жку.', 'Dê-me uma colher, por favor.'),
    word('sklianka', 'noun', 'скля́нка', 'copo', 'Скля́нка води́, будь ла́ска.', 'Um copo de água, por favor.'),
    word('nemaie', 'other', 'нема́є', 'não há', 'Молока́ нема́є.', 'Não há leite.', { alts: ['нема́'] }),
    word('holodnyi', 'adj', 'голо́дний', 'com fome', 'Я ду́же голо́дний!', 'Tenho muita fome!', { alts: ['голо́дна', 'голо́дне'], note: 'Não confunda com *холо́дний*, «frio».' }),
    word('kholodnyi', 'adj', 'холо́дний', 'frio', 'Суп уже́ холо́дний.', 'A sopa já está fria.', { alts: ['холо́дна', 'холо́дне'] }),
  ],
  phrases: [
    phrase('smachnoho', 'Смачно́го!', 'Bom apetite!', 'Ось ваш борщ. Смачно́го!', 'Aqui está o seu borche. Bom apetite!'),
    phrase('ne-yim', 'Я не їм м’я́са.', 'Não como carne.', 'Ви́бачте, я не їм м’я́са.', 'Desculpe, não como carne.'),
    phrase('shche-trokhy', 'Мо́жна ще тро́хи?', 'Posso repetir um pouco?', 'Так сма́чно! Мо́жна ще тро́хи?', 'Está tão bom! Posso repetir um pouco?'),
    phrase('budmo', 'Бу́дьмо!', 'Saúde! (brinde)', 'За дру́зів! Бу́дьмо!', 'Aos amigos! Saúde!', { note: 'À letra: «Que existamos!» Responde-se *Гей!*' }),
  ],
  saying: saying('apetyt', 'Апети́т прихо́дить під час їди́.', 'O comer e o coçar, o mal é começar.', 'Ти не голо́дний? Апети́т прихо́дить під час їди́.', 'Não tens fome? O apetite vem ao comer.', { note: 'À letra: «O apetite vem durante a refeição».' }),
  slang: [
    slang('smakota', 'friendly', 'Смакота́!', 'Que delícia!', 'Це ти готува́ла? Смакота́!', 'Foste tu que cozinhaste? Que delícia!'),
    slang('khavaty', 'rude', 'ха́вати', 'morfar, comer', 'Що бу́демо ха́вати?', 'O que é que vamos morfar?', { note: 'Só entre amigos próximos.' }),
  ],
  grammar: {
    title: 'O genitivo: não há, sem, um copo de',
    body: [
      'O genitivo é o caso mais usado. Serve depois de *нема́є*, *без*, *бага́то*, *до*, *від*, *бі́ля*, e para dizer «de»: *скля́нка води́*.',
      'Femininos: *-а* passa a *-и*, *-я* passa a *-і*. *Ка́ва – без ка́ви*, *цибу́ля – без цибу́лі*.',
      'Neutros: *-о* passa a *-а*. *Молоко́ – нема́є молока́*, *м’я́со – без м’я́са*.',
      'Masculinos: *-а* para pessoas e muitos objetos, *-у* para substâncias e ideias. *Брат – бра́та*, *цу́кор – цу́кру*, *час – ча́су*.',
      'Na frase negativa, aquilo que não se come nem se tem vai muitas vezes para o genitivo: *Я не їм м’я́са.*',
      '*Ї́сти* é irregular: *їм, їси́, їсть, їмо́, їсте́, їдя́ть*.',
    ],
    tense: 'present',
    verbs: ['ї́сти', 'готува́ти'],
    gaps: [
      gap(1, 'Нема́є ___.', 'молока́', 'Não há leite.', 'молоко́'),
      gap(2, 'Чай без ___.', 'цу́кру', 'Chá sem açúcar.', 'цу́кор'),
      gap(3, 'Скля́нка ___, будь ла́ска.', 'води́', 'Um copo de água, por favor.', 'вода́'),
      gap(4, 'Борщ без ___.', 'м’я́са', 'Borche sem carne.', 'м’я́со'),
      gap(5, 'Сала́т без ___.', 'цибу́лі', 'Salada sem cebola.', 'цибу́ля'),
      gap(6, 'У ме́не нема́є ___.', 'бра́та', 'Não tenho irmãos.', 'брат'),
      gap(7, 'У нас нема́є ___.', 'ча́су', 'Não temos tempo.', 'час'),
      gap(8, 'Я не ___ ри́би.', 'їм', 'Não como peixe.', 'ї́сти'),
      gap(9, 'Вони́ вже ___.', 'їдя́ть', 'Eles já estão a comer.', 'ї́сти'),
      gap(10, 'Сього́дні я ___ вече́рю.', 'готу́ю', 'Hoje faço eu o jantar.', 'готува́ти'),
    ],
  },
  conversation: [
    them('Сіда́й! Ти голо́дна?', 'Senta-te! Tens fome?'),
    pick('A Ana diz que tem muita fome.', 'Так, я ду́же голо́дна!', 'Так, я ду́же холо́дна!', 'Так, я ду́же голо́дний!'),
    them('У нас сього́дні борщ із м’я́сом.', 'Hoje temos borche com carne.'),
    write('Diga que não come carne.', 'Я не їм м’я́са', 'Ви́бач, я не їм м’я́са', 'Ви́бачте, я не їм м’я́са', 'Я не їм м’я́со'),
    them('Нічо́го! Є варе́ники з карто́плею.', 'Não faz mal! Há pastéis cozidos com batata.'),
    pick('Diga que ótimo e que gosta de batatas.', 'Чудо́во! Я люблю́ карто́плю.', 'Чудо́во! Я не люблю́ карто́плю.', 'Чудо́во! У ме́не нема́є карто́плі.'),
    them('Ось, смачно́го!', 'Aqui tens, bom apetite!'),
    write('Peça para repetir um pouco.', 'Мо́жна ще тро́хи', 'А мо́жна ще тро́хи', 'Мо́жна ще'),
    them('Звича́йно! Що бу́деш пи́ти?', 'Claro! O que vais beber?'),
    write('Peça um copo de água, por favor.', 'Скля́нку води́, будь ла́ска', 'Скля́нка води́, будь ла́ска', 'Во́ду, будь ла́ска', 'Скля́нку води́'),
  ],
}
