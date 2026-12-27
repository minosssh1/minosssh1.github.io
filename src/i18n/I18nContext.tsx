import { createContext, useContext, type ReactNode } from 'react';
import type { LocaleId, SiteTranslation } from './translations';

export function localePath(id: LocaleId) {
  return id === 'ru' ? '/' : `/${id}/`;
}

interface I18nValue {
  locale: LocaleId;
  t: SiteTranslation;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children, ...value }: I18nValue & { children: ReactNode }) {
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
