import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/cyrillic-400.css';
import './styles/glance-dark.css';
import './styles/concepts.css';
import { initConcept } from './concept';
import { I18nProvider, localePath } from './i18n/I18nContext';
import { LOCALE_LIST, TRANSLATIONS, type SiteTranslation } from './i18n/translations';
import App from './App';

function migrateLegacyLink() {
  const url = new URL(location.href);
  if (!['/', '/index.html'].includes(url.pathname)) return false;
  const lang = url.searchParams.get('lang')?.toLowerCase();
  if (!lang) return false;
  const id = ['zh-cn', 'zh-hans', 'zh-tw'].includes(lang) ? 'zh' : lang;
  const match = LOCALE_LIST.find(item => item.id === id);
  if (!match) return false;
  url.pathname = localePath(match.id);
  url.searchParams.delete('lang');
  if (match.id !== 'ru') {
    location.replace(url.href);
    return true;
  }
  history.replaceState(history.state, '', url.href);
  return false;
}

function start() {
  const root = document.getElementById('root')!;
  const path = location.pathname.replace(/index\.html$/, '');
  const locale = LOCALE_LIST.find(item => localePath(item.id) === path)?.id ?? 'ru';
  // Production includes only the active dictionary. Vite removes the dev branch.
  const t: SiteTranslation = import.meta.env.DEV
    ? TRANSLATIONS[locale]
    : JSON.parse(document.getElementById('page-data')!.textContent!);
  document.documentElement.dataset.app = 'dockflow';
  initConcept();
  const tree = (
    <StrictMode>
      <I18nProvider locale={locale} t={t}><App /></I18nProvider>
    </StrictMode>
  );
  if (import.meta.env.DEV) {
    document.documentElement.lang = t.meta.htmlLang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
    createRoot(root).render(tree);
  } else {
    hydrateRoot(root, tree);
  }
}

if (!migrateLegacyLink()) start();
