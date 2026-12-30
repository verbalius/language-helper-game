import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(3)

export const b03: Block = {
  id: 3,
  level: 1,
  title: 'Família e casa',
  words: [
    word('mama', 'noun', 'ма́ма', 'mãe', 'Моя́ ма́ма вдо́ма.', 'A minha mãe está em casa.'),
    word('tato', 'noun', 'та́то', 'pai', 'Та́то ще на робо́ті.', 'O pai ainda está no trabalho.', { note: 'Termina em *-о*, mas é masculino: *мій та́то*.' }),
    word('brat', 'noun', 'брат', 'irmão', 'Мій брат живе́ у Льво́ві.', 'O meu irmão vive em Lviv.'),
    word('sestra', 'noun', 'сестра́', 'irmã', 'Моя́ сестра́ вивча́є португа́льську.', 'A minha irmã está a aprender português.'),
    word('dytyna', 'noun', 'дити́на', 'criança, filho', 'Дити́на вже спить.', 'A criança já está a dormir.', { note: 'É sempre feminino. O plural é *ді́ти*.' }),

    word('syn', 'noun', 'син', 'filho', 'Наш син уже́ вели́кий.', 'O nosso filho já é grande.'),
    word('donka', 'noun', 'до́нька', 'filha', 'Моя́ до́нька лю́бить молоко́.', 'A minha filha gosta de leite.'),
    word('babusia', 'noun', 'бабу́ся', 'avó', 'Бабу́ся живе́ в селі́.', 'A avó vive na aldeia.'),
    word('didus', 'noun', 'діду́сь', 'avô', 'Діду́сь зна́є все.', 'O avô sabe tudo.'),
    word('simia', 'noun', 'сім’я́', 'família', 'У нас вели́ка сім’я́.', 'Temos uma família grande.', { alts: ['роди́на'] }),

    word('cholovik', 'noun', 'чолові́к', 'homem, marido', 'Мій чолові́к – ку́хар.', 'O meu marido é cozinheiro.'),
    word('druzhyna', 'noun', 'дружи́на', 'esposa', 'Його́ дружи́на з Оде́си.', 'A mulher dele é de Odessa.'),
    word('dim', 'noun', 'дім', 'casa', 'Наш дім стари́й.', 'A nossa casa é velha.'),
    word('kvartyra', 'noun', 'кварти́ра', 'apartamento', 'Кварти́ра мале́нька, але́ га́рна.', 'O apartamento é pequeno, mas bonito.'),
    word('kimnata', 'noun', 'кімна́та', 'quarto, sala', 'Це моя́ кімна́та.', 'Este é o meu quarto.'),

    word('ye', 'other', 'є', 'há, existe', 'У ме́не є брат.', 'Tenho um irmão.', { note: '«Ter» diz-se «junto de mim há»: *у ме́не є*.' }),
    word('velykyi', 'adj', 'вели́кий', 'grande', 'Яки́й вели́кий кіт!', 'Que gato tão grande!', { alts: ['вели́ка', 'вели́ке'] }),
    word('malenkyi', 'adj', 'мале́нький', 'pequeno', 'Мій брат ще мале́нький.', 'O meu irmão ainda é pequeno.', { alts: ['мале́нька', 'мале́ньке'] }),
    word('liubyty', 'verb', 'люби́ти', 'gostar, amar', 'Я люблю́ свою́ сім’ю́.', 'Gosto muito da minha família.'),
    word('vdoma', 'adv', 'вдо́ма', 'em casa', 'Ти вже вдо́ма?', 'Já estás em casa?', { alts: ['удо́ма'] }),
  ],
  phrases: [
    phrase('u-mene-ye', 'У ме́не є дво́є діте́й.', 'Tenho dois filhos.', 'Ми живемо́ тут. У ме́не є дво́є діте́й.', 'Vivemos aqui. Tenho dois filhos.'),
    phrase('skilky-rokiv', 'Скі́льки тобі́ ро́ків?', 'Que idade tens?', 'Скі́льки тобі́ ро́ків? – Мені́ два́дцять.', '– Que idade tens? – Tenho vinte anos.', { note: 'À letra: «Quantos anos a ti?»' }),
    phrase('zakhodte', 'Захо́дьте, будь ла́ска!', 'Entre, por favor!', 'До́брий день! Захо́дьте, будь ла́ска!', 'Bom dia! Entre, por favor!', { note: 'A um amigo diz-se *захо́дь*. Em casa, tiram-se os sapatos à entrada.' }),
    phrase('pochuvaitesia', 'Почува́йтеся як удо́ма.', 'Esteja à vontade.', 'Сіда́йте, почува́йтеся як удо́ма.', 'Sente-se, esteja à vontade.'),
  ],
  saying: saying('dim', 'Усю́ди до́бре, а вдо́ма найкра́ще.', 'Não há nada como a nossa casa.', 'Наре́шті ми тут! Усю́ди до́бре, а вдо́ма найкра́ще.', 'Finalmente chegámos! Não há nada como a nossa casa.'),
  slang: [
    slang('maliy', 'friendly', 'мали́й', 'puto, miúdo', 'Де твій мали́й? – У шко́лі.', '– Onde está o teu miúdo? – Na escola.', { note: 'De uma menina diz-se *мала́*.' }),
    slang('predky', 'rude', 'пре́дки', 'os velhos (os pais)', 'Мої́ пре́дки сього́дні вдо́ма.', 'Os meus velhos estão em casa hoje.', { note: 'À letra: «antepassados». Não o diga à frente dos pais.' }),
  ],
  grammar: {
    title: 'Ter e formar o plural',
    body: [
      '«Tenho» diz-se *у ме́не є*. A coisa que se tem fica na forma do dicionário: *У ме́не є брат.*',
      'O plural termina quase sempre em *-и* ou *-і*: *брат – брати́*, *ма́ма – ма́ми*, *бабу́ся – бабу́сі*. Os neutros fazem *-а*: *вікно́ – ві́кна*.',
      'Alguns plurais decoram-se: *люди́на – лю́ди*, *дити́на – ді́ти*, *друг – дру́зі*.',
      'Às vezes o *і* passa a *о*: *дім – доми́*, *кіт – коти́*. É muito frequente em ucraniano.',
      'No plural há uma só forma para os três géneros: *мої́*, *твої́*, *га́рні*, *вели́кі*.',
    ],
    tables: [
      { title: 'Ter', rows: [['eu tenho', 'у ме́не є'], ['tu tens', 'у те́бе є'], ['ele tem', 'у ньо́го є'], ['ela tem', 'у не́ї є'], ['nós temos', 'у нас є'], ['o senhor tem, vocês têm', 'у вас є'], ['eles têm', 'у них є']] },
      { title: 'De quem é', rows: [['nosso, nossa', 'наш, на́ша'], ['vosso, vossa', 'ваш, ва́ша'], ['dele', 'його́'], ['dela', 'її́'], ['deles', 'ї́хній']] },
    ],
    gaps: [
      gap(1, 'У ___ є сестра́.', 'ме́не', 'Tenho uma irmã.', 'eu'),
      gap(2, 'У ___ є ді́ти?', 'вас', 'A senhora tem filhos?', 'ви'),
      gap(3, 'У ___ є кіт.', 'не́ї', 'Ela tem um gato.', 'вона́'),
      gap(4, 'У ___ є брат?', 'те́бе', 'Tens irmãos?', 'ти'),
      gap(5, 'Мої́ ___ живу́ть тут.', 'брати́', 'Os meus irmãos vivem aqui.', 'брат'),
      gap(6, 'Це мої́ ___.', 'ді́ти', 'São os meus filhos.', 'дити́на'),
      gap(7, 'Це до́брі ___.', 'лю́ди', 'São boas pessoas.', 'люди́на'),
      gap(8, 'Мої́ ___ вивча́ють мо́ву.', 'дру́зі', 'Os meus amigos estão a aprender a língua.', 'друг'),
      gap(9, 'Це ___ дім.', 'наш', 'Esta é a nossa casa.', 'nosso'),
      gap(10, 'Там старі́ доми́? – Так, ___ старі́.', 'вони́', '– Há ali casas velhas? – Sim, são velhas.', 'elas'),
    ],
  },
  conversation: [
    them('До́брий день! Захо́дьте, будь ла́ска!', 'Bom dia! Entre, por favor!'),
    write('Agradeça.', 'Дя́кую', 'Дя́кую, до́брий день', 'До́брий день, дя́кую'),
    them('Це моя́ сім’я́. У вас є ді́ти?', 'Esta é a minha família. Tem filhos?'),
    pick('Diga que sim: um filho e uma filha.', 'Так, у ме́не є син і до́нька.', 'Так, я є син і до́нька.', 'Так, у вас є син і до́нька.'),
    them('Чудо́во! А де вони́?', 'Que bom! E onde estão?'),
    write('Diga que estão em casa.', 'Вони́ вдо́ма', 'Вдо́ма', 'Удо́ма', 'Вони́ удо́ма'),
    them('А це на́ша кварти́ра. Вона́ мале́нька.', 'E este é o nosso apartamento. É pequeno.'),
    pick('Diga que o apartamento é muito bonito.', 'Але́ кварти́ра ду́же га́рна!', 'Але́ кварти́ра ду́же га́рний!', 'Але́ кварти́ра ду́же га́рне!'),
    them('Дя́кую! Чай чи ка́ву?', 'Obrigado! Chá ou café?'),
    write('Peça chá, por favor.', 'Чай, будь ла́ска', 'Чай', 'Мо́жна чай', 'Чай, дя́кую'),
  ],
}
