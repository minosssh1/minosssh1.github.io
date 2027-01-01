export const DOCKFLOW_META = {
  name: 'DockFlow',
  version: '3.5.2',
  license: 'MIT License',
  requirementsShort: 'macOS 14.0+',
  requirementsArch: 'Apple Silicon & Intel',
  repoUrl: 'https://github.com/minosssh1/DockFlow',
  releasesUrl: 'https://github.com/minosssh1/DockFlow/releases',
  dmgUrl:
    'https://github.com/minosssh1/DockFlow/releases/download/3.5.2/DockFlow-Installer.dmg',
  dmgSha256Url:
    'https://github.com/minosssh1/DockFlow/releases/download/3.5.2/DockFlow-Installer.dmg.sha256',
  dmgSha256: 'a101d5c949d8e9a68111678812bfdafd55da0ceb0c0d5a5786c75727cd6ef881',
  issuesUrl: 'https://github.com/minosssh1/DockFlow/issues',
  licenseUrl: 'https://github.com/minosssh1/DockFlow/blob/main/LICENSE',
};

interface ExceptionApp {
  id: string;
  name: string;
  subtitle: string;
  defaultExcluded: boolean;
  monogram: string;
}

export const EXCEPTION_APPS: ExceptionApp[] = [
  {
    id: 'telegram',
    name: 'Telegram',
    subtitle: 'Уведомления и звонки',
    defaultExcluded: true,
    monogram: 'Tg',
  },
  {
    id: 'discord',
    name: 'Discord',
    subtitle: 'Голосовые каналы',
    defaultExcluded: true,
    monogram: 'Ds',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    subtitle: 'Фоновая музыка',
    defaultExcluded: true,
    monogram: 'Sp',
  },
  {
    id: 'music',
    name: 'Музыка',
    subtitle: 'Системный медиаплеер',
    defaultExcluded: true,
    monogram: 'Mu',
  },
];

export interface ArchitectureCard {
  id: string;
  num: string;
  icon: 'cpu' | 'shield' | 'lock' | 'refresh' | 'feather' | 'layers' | 'check';
  title: string;
  subtitle: string;
  backText: string;
  isSecurityCard?: boolean;
}

export const ARCHITECTURE_CARDS: ArchitectureCard[] = [
  {
    id: 'zero-cpu',
    num: '01',
    icon: 'cpu',
    title: '0% в простое.',
    subtitle: 'Никаких таймеров и фоновых опросов.',
    backText:
      'DockFlow работает исключительно на событиях macOS (CGEventTap и AXObserver). Пока вы не кликаете по Dock или крестику окна, процесс спит и не тратит батарею MacBook.',
  },
  {
    id: 'security',
    num: '02',
    icon: 'shield',
    title: 'Безопасность.',
    subtitle: 'Универсальный доступ — только для окон и Dock.',
    backText:
      'DockFlow не записывает экран, не читает нажатия клавиш и не передаёт данные в сеть. Доступ всегда можно отозвать в Системных настройках macOS.',
    isSecurityCard: true,
  },
  {
    id: 'local-only',
    num: '03',
    icon: 'check',
    title: 'Полностью локально.',
    subtitle: 'Без телеметрии и внешних серверов.',
    backText:
      'Никакие данные об открытых окнах, запущенных приложениях или кликах не покидают ваш Mac. Сеть используется только при проверке обновлений на GitHub Releases.',
  },
  {
    id: 'signed-ota',
    num: '04',
    icon: 'lock',
    title: 'Подписанные обновления.',
    subtitle: 'Проверка SHA-256 и Hardened Runtime.',
    backText:
      'Каждое обновление сверяет контрольную сумму DMG, закреплённый сертификат DockFlow Release 2026 и флаги безопасности macOS до замены приложения.',
  },
  {
    id: 'session-safe',
    num: '05',
    icon: 'layers',
    title: 'Сохраняет вкладки.',
    subtitle: 'Безопасное закрытие браузеров через ⌘Q.',
    backText:
      'При закрытии последнего окна Safari, Chrome, Arc или Firefox DockFlow мягко завершает приложение вместо закрытия одного окна — все вкладки восстанавливаются при следующем запуске.',
  },
  {
    id: 'native-swift',
    num: '06',
    icon: 'feather',
    title: 'Нативный Swift.',
    subtitle: 'Universal для Apple Silicon и Intel.',
    backText:
      'Собрано без Electron и тяжёлых веб-движков. Мгновенный запуск, нативная строка меню macOS 14+, светлая и тёмная темы и минимальный вес дистрибутива.',
  },
  {
    id: 'open-source',
    num: '07',
    icon: 'refresh',
    title: 'Открытый код.',
    subtitle: 'MIT License на GitHub.',
    backText:
      'Весь исходный код открыт для проверки. Вы можете изучить реализацию, собрать приложение самостоятельно или предложить улучшение через Pull Request.',
  },
];

export type MiddleClickAction = 'newWindow' | 'quitApp' | 'hideApp';

export const MIDDLE_CLICK_ACTIONS: {
  id: MiddleClickAction;
  title: string;
  shortcut: string;
  desc: string;
}[] = [
  {
    id: 'newWindow',
    title: 'Новое окно',
    shortcut: '⌘N',
    desc: 'Мгновенно открывает новое окно приложения прямо с Dock.',
  },
  {
    id: 'quitApp',
    title: 'Завершить приложение',
    shortcut: '⌘Q',
    desc: 'Полностью закрывает программу вместе со всеми её окнами.',
  },
  {
    id: 'hideApp',
    title: 'Скрыть окна',
    shortcut: '⌘H',
    desc: 'Аккуратно убирает приложение с экрана, не завершая его.',
  },
];
