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

export interface ExceptionApp {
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

export const LOCALES = [
  {
    id: 'ru',
    label: 'Русский',
    heading: 'Управление окнами',
    tabs: ['Правила', 'Искл.', 'Система'] as const,
    row1: 'Эффект Джинна в Доке',
    row2: 'Закрывать по крестику (⌘Q)',
    row3: 'Тактильный отклик (Haptic)',
    exclStatus: 'В фоне',
    sysAxLabel: 'Универсальный доступ',
    sysAxState: 'Активен',
    sysLangLabel: 'Язык интерфейса',
    sysUpdLabel: 'Обновления',
  },
  {
    id: 'en',
    label: 'English',
    heading: 'Window Rules',
    tabs: ['Rules', 'Excl.', 'System'] as const,
    row1: 'Genie Effect on Dock Click',
    row2: 'Quit on Last Window Close',
    row3: 'Force Touch Haptic Feedback',
    exclStatus: 'Background',
    sysAxLabel: 'Accessibility',
    sysAxState: 'Active',
    sysLangLabel: 'Language',
    sysUpdLabel: 'Updates',
  },
  {
    id: 'uk',
    label: 'Українська',
    heading: 'Керування вікнами',
    tabs: ['Правила', 'Викл.', 'Система'] as const,
    row1: 'Ефект Джина в Доці',
    row2: 'Закривати по хрестику (⌘Q)',
    row3: 'Тактильний відгук (Haptic)',
    exclStatus: 'У фоні',
    sysAxLabel: 'Універсальний доступ',
    sysAxState: 'Активний',
    sysLangLabel: 'Мова інтерфейсу',
    sysUpdLabel: 'Оновлення',
  },
  {
    id: 'zh',
    label: '中文',
    heading: '窗口规则',
    tabs: ['规则', '例外', '系统'] as const,
    row1: '点击 Dock 触发神奇效果',
    row2: '关闭最后窗口时退出应用',
    row3: '触控板力度反馈',
    exclStatus: '后台运行',
    sysAxLabel: '辅助功能权限',
    sysAxState: '已启用',
    sysLangLabel: '界面语言',
    sysUpdLabel: '检查更新',
  },
] as const;

export const INSTALL_STEPS = [
  { num: '01', title: 'Скачайте DMG', text: 'Актуальный Universal-образ (arm64 + x86_64).' },
  { num: '02', title: 'Перенесите в Программы', text: 'Перетащите иконку DockFlow в папку Applications.' },
  { num: '03', title: 'Разрешите доступ', text: 'Включите DockFlow в разделе «Универсальный доступ».' },
];

export const FAQ_ITEMS = [
  {
    q: 'Что такое DockFlow?',
    a: 'DockFlow — лёгкая нативная macOS-утилита на Swift, которая возвращает привычную логику работы с Dock: сворачивание окна повторным кликом с эффектом Джинна, умное завершение приложений по крестику и защиту выбранных фоновых программ.',
  },
  {
    q: 'DockFlow бесплатный?',
    a: 'Да. DockFlow полностью бесплатен и распространяется с открытым исходным кодом под лицензией MIT. Все релизы публикуются на GitHub Releases.',
  },
  {
    q: 'Какие версии macOS и процессоры поддерживаются?',
    a: 'Требуется macOS 14.0 Sonoma или новее. В одном Universal-пакете сразу собраны версии для Apple Silicon (M1/M2/M3/M4) и Intel Mac.',
  },
  {
    q: 'Зачем нужен Универсальный доступ (Accessibility)?',
    a: 'Это системное разрешение macOS, без которого ни одна утилита не может считывать позицию иконок Dock, сворачивать окна и отслеживать клик по кнопке закрытия. Доступ используется строго локально и только для управления окнами.',
  },
  {
    q: 'Не потеряю ли я вкладки браузера при закрытии?',
    a: 'Нет. Для Safari, Chrome, Arc, Edge, Firefox и других браузеров при закрытии последнего окна DockFlow отправляет корректную команду завершения (⌘Q), поэтому все открытые вкладки сохраняются.',
  },
  {
    q: 'Как оставить Telegram, Discord или Spotify в фоне?',
    a: 'Откройте панель DockFlow в строке меню, перейдите во вкладку «Исключения» и добавьте нужное приложение в список. При закрытии окна оно продолжит работать в фоне и принимать уведомления.',
  },
  {
    q: 'Как работают обновления?',
    a: 'Встроенный механизм проверяет новые релизы на GitHub, скачивает образ и автоматически проверяет контрольную сумму SHA-256 и подпись разработчика перед установкой.',
  },
  {
    q: 'Сколько ресурсов тратит приложение?',
    a: 'DockFlow построен на событийной модели (без фонового опроса процессора). В простое нагрузка на CPU составляет 0.0%, а приложение не нагружает аккумулятор MacBook.',
  },
];
