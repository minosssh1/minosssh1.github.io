import { createContext, useContext, type ReactNode } from 'react';
import type { LocaleId, SiteTranslation } from './translations';

export function localePath(id: LocaleId) {
  return id === 'ru' ? '/' : `/${id}/`;
}

function navigateToLocale(next: LocaleId) {
  if (typeof window === 'undefined') return;
  const url = new URL(localePath(next), window.location.origin);
  try {
    const concept = new URLSearchParams(window.location.search).get('concept');
    if (concept) url.searchParams.set('concept', concept);
  } catch {
    // Ignore malformed query strings
  }
  window.location.assign(url.href);
}

interface I18nValue {
  locale: LocaleId;
  t: SiteTranslation;
  setLocale: (next: LocaleId) => void;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({
  children,
  locale,
  t,
  setLocale = navigateToLocale,
}: {
  children: ReactNode;
  locale: LocaleId;
  t: SiteTranslation;
  setLocale?: (next: LocaleId) => void;
}) {
  return (
    <I18nContext.Provider value={{ locale, t, setLocale }}>{children}</I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
