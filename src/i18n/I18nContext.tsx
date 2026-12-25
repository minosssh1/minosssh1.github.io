import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { TRANSLATIONS, type LocaleId, type SiteTranslation } from './translations';

const STORAGE_KEY = 'dockflow-locale';
const VALID_LOCALES: LocaleId[] = ['ru', 'en', 'uk', 'zh'];

function isLocale(val: string | null | undefined): val is LocaleId {
  return !!val && VALID_LOCALES.includes(val as LocaleId);
}

function detectInitialLocale(): LocaleId {
  if (typeof window === 'undefined') return 'ru';

  try {
    const param = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
    if (param === 'zh-cn' || param === 'zh-hans' || param === 'zh-tw') return 'zh';
    if (isLocale(param)) return param;
  } catch {
    // Ignore malformed query strings
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // Ignore storage access restrictions
  }

  const langs =
    typeof navigator !== 'undefined'
      ? navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language]
      : [];

  for (const raw of langs) {
    const lower = (raw || '').toLowerCase();
    if (lower.startsWith('uk')) return 'uk';
    if (lower.startsWith('zh')) return 'zh';
    if (lower.startsWith('ru')) return 'ru';
    if (lower.startsWith('en')) return 'en';
  }

  return 'en';
}

interface I18nValue {
  locale: LocaleId;
  setLocale: (next: LocaleId) => void;
  t: SiteTranslation;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleId>(detectInitialLocale);

  const setLocale = (next: LocaleId) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
  };

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang;
    document.title = t.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', t.meta.description);
    }
    // Recalculate damped scroll-reveal targets after localized line-wrapping changes
    const id = requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'));
    });
    return () => cancelAnimationFrame(id);
  }, [t]);

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
