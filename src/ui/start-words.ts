import type { Native } from '../content/native.ts'

export type Words = {
  speak: string
  learn: string
  back: string
  restore: string
  notBackup: string
  donate: string
  names: Record<Native, string>
  drive: string
  driveText: string
  driveOpen: string
  driveBusy: string
  driveProblem: { none: string; popup: string; newer: string; failed: string }
  privacy: string
  goBack: string
  install: string
  installWhy: string
  installFresh: string
  installIos: string[]
  installAndroid: string[]
  installFrom: string
  installNow: string
  installed: string
  installSkip: string
}

/** The start screen comes before any choice of language, so it is in the browser's. */
export const WORDS: Record<Native, Words> = {
  uk: {
    speak: 'Яка ваша рідна мова?', learn: 'Яку мову хочете вивчати?', back: 'Змінити мову навчання',
    restore: 'Відновити з резервної копії', notBackup: 'Це не копія прогресу, або вона з новішої версії.', donate: 'Подарувати голос',
    names: { uk: 'Українська', pt: 'Португальська', en: 'Англійська' },
    drive: 'Відновити з Google Drive', driveText: 'Якщо ви вже зберігали прогрес у Google Drive, увійдіть у той самий обліковий запис. Гра бачить лише власні файли.',
    driveOpen: 'Увійти в Google', driveBusy: 'Шукаємо ваш прогрес…',
    driveProblem: { none: 'У цьому обліковому записі немає збереженого прогресу.', popup: 'Браузер заблокував вікно Google. Дозвольте спливні вікна й спробуйте ще раз.', newer: 'Цей прогрес із новішої версії гри. Оновіть сторінку й спробуйте ще раз.', failed: 'Не вдалося отримати прогрес. Перевірте інтернет і спробуйте ще раз.' },
    privacy: 'Приватність', goBack: 'Назад',
    install: 'Спершу додайте гру на головний екран', installWhy: 'Так вона відкриватиметься, як звичайний застосунок, і працюватиме без інтернету.',
    installFresh: 'Зробіть це зараз: гра на головному екрані починає з нуля й не бачить того, що ви вивчили в браузері.',
    installIos: ['Натисніть «Поділитися» (квадрат зі стрілкою вгору). Якщо кнопки не видно, спершу натисніть «•••».', 'Прокрутіть список і виберіть «На екран “Початок”».', 'Натисніть «Додати» й відкрийте гру з головного екрана.'],
    installAndroid: ['Відкрийте меню браузера (три крапки).', 'Виберіть «Додати на головний екран» або «Установити».', 'Відкрийте гру з головного екрана.'],
    installFrom: 'Відкрили посилання в Telegram чи іншому застосунку? Спершу відкрийте цю сторінку у своєму браузері.',
    installNow: 'Установити', installed: 'Готово. Тепер відкрийте гру з головного екрана.', installSkip: 'Продовжити в браузері',
  },
  pt: {
    speak: 'Qual é a sua língua materna?', learn: 'Que língua quer aprender?', back: 'Mudar a língua a aprender',
    restore: 'Restaurar cópia de segurança', notBackup: 'Não é uma cópia do progresso, ou é de uma versão mais recente.', donate: 'Doar a sua voz',
    names: { uk: 'Ucraniano', pt: 'Português', en: 'Inglês' },
    drive: 'Restaurar do Google Drive', driveText: 'Se já guardou o progresso no Google Drive, entre com a mesma conta. O jogo só vê os seus próprios ficheiros.',
    driveOpen: 'Entrar no Google', driveBusy: 'À procura do seu progresso…',
    driveProblem: { none: 'Não há progresso guardado nesta conta.', popup: 'O navegador bloqueou a janela do Google. Autorize as janelas pop-up e tente outra vez.', newer: 'Este progresso é de uma versão mais recente do jogo. Atualize a página e tente outra vez.', failed: 'Não foi possível obter o progresso. Verifique a ligação à Internet e tente outra vez.' },
    privacy: 'Privacidade', goBack: 'Voltar',
    install: 'Primeiro, ponha o jogo no ecrã principal', installWhy: 'Assim abre como qualquer aplicação e funciona sem Internet.',
    installFresh: 'Faça-o já: no ecrã principal, o jogo começa do zero e não vê o que aprendeu no navegador.',
    installIos: ['Toque em «Partilhar» (o quadrado com uma seta para cima). Se não o vir, toque primeiro em «•••».', 'Desça na lista e escolha «Adicionar ao ecrã principal».', 'Toque em «Adicionar» e abra o jogo a partir do ecrã principal.'],
    installAndroid: ['Abra o menu do navegador (os três pontos).', 'Escolha «Adicionar ao ecrã principal» ou «Instalar».', 'Abra o jogo a partir do ecrã principal.'],
    installFrom: 'Abriu a ligação no WhatsApp ou noutra aplicação? Abra primeiro esta página no seu navegador.',
    installNow: 'Instalar', installed: 'Já está. Agora abra o jogo a partir do ecrã principal.', installSkip: 'Continuar no navegador',
  },
  en: {
    speak: 'What’s your native language?', learn: 'What language do you want to learn?', back: 'Change the language to learn',
    restore: 'Restore from backup', notBackup: 'This isn’t a copy of your progress, or it’s from a newer version.', donate: 'Donate a Portuguese or Ukrainian voice',
    names: { uk: 'Ukrainian', pt: 'Portuguese', en: 'English' },
    drive: 'Restore from Google Drive', driveText: 'If you’ve saved your progress in Google Drive before, sign in with the same account. The game sees only its own files.',
    driveOpen: 'Sign in to Google', driveBusy: 'Looking for your progress…',
    driveProblem: { none: 'There’s no saved progress in this account.', popup: 'The browser blocked the Google window. Allow pop-ups and try again.', newer: 'This progress is from a newer version of the game. Refresh the page and try again.', failed: 'Couldn’t get your progress. Check your connection and try again.' },
    privacy: 'Privacy', goBack: 'Back',
    install: 'First, add the game to your home screen', installWhy: 'It’ll open like any other app and work without the internet.',
    installFresh: 'Do it now: the game on the home screen starts from scratch and can’t see what you’ve learned in the browser.',
    installIos: ['Tap Share (the square with an arrow pointing up). If you can’t see it, tap ••• first.', 'Scroll down and choose “Add to Home Screen”.', 'Tap “Add”, then open the game from your home screen.'],
    installAndroid: ['Open the browser menu (three dots).', 'Choose “Add to Home screen” or “Install”.', 'Open the game from your home screen.'],
    installFrom: 'Opened the link inside another app, such as Telegram? Open this page in your browser first.',
    installNow: 'Install', installed: 'Done. Now open the game from your home screen.', installSkip: 'Continue in the browser',
  },
}
