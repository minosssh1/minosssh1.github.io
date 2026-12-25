import { useEffect, useRef, useState } from 'react';
import {
  AppWindow,
  Check,
  Download,
  Github,
  Globe,
  HelpCircle,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { DOCKFLOW_META } from '../data/dockflowData';
import { useI18n } from '../i18n/I18nContext';
import { LOCALE_LIST } from '../i18n/translations';

/**
 * Compact bottom-center icon-only Dock with slow hover-expand labels
 * and an integrated 4-language floating popover menu.
 */
export function TopNav() {
  const { locale, setLocale, t } = useI18n();
  const [langOpen, setLangOpen] = useState(false);
  const langWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!langOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!langWrapRef.current?.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [langOpen]);

  const dockItems = [
    { href: '#design', label: t.nav.features, icon: Layers },
    { href: '#smart-close', label: t.nav.smartClose, icon: AppWindow },
    { href: '#architecture', label: t.nav.security, icon: ShieldCheck },
    { href: '#faq', label: t.nav.faq, icon: HelpCircle },
  ];

  return (
    <header className="dock-nav-wrap">
      <nav className="dock-nav" aria-label={t.nav.ariaNav}>
        <a href="#hero" className="dock-nav__item dock-nav__brand" aria-label={t.nav.brandAria}>
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark__win" />
            <span className="brand-mark__dock" />
          </span>
          <span className="dock-nav__label">
            <span>DockFlow</span>
          </span>
        </a>

        <span className="dock-nav__sep" aria-hidden="true" />

        {dockItems.map(({ href, label, icon: Icon }) => (
          <a key={href} href={href} className="dock-nav__item" aria-label={label}>
            <Icon size={19} strokeWidth={1.85} aria-hidden="true" />
            <span className="dock-nav__label">
              <span>{label}</span>
            </span>
          </a>
        ))}

        <span className="dock-nav__sep" aria-hidden="true" />

        <div className="dock-lang-wrap" ref={langWrapRef}>
          {langOpen && (
            <div className="dock-lang-menu" role="menu" aria-label={t.nav.languageMenuAria}>
              {LOCALE_LIST.map((item) => {
                const active = item.id === locale;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    className={`dock-lang-option ${active ? 'is-active' : ''}`}
                    onClick={() => {
                      setLocale(item.id);
                      setLangOpen(false);
                    }}
                  >
                    <span>{item.nativeName}</span>
                    {active && <Check size={14} strokeWidth={2.4} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            className={`dock-nav__item dock-lang-btn ${langOpen ? 'is-open' : ''}`}
            aria-label={t.nav.languageAria}
            aria-haspopup="menu"
            aria-expanded={langOpen}
            onClick={() => setLangOpen((v) => !v)}
          >
            <Globe size={18} strokeWidth={1.85} aria-hidden="true" />
            <span className="dock-nav__label">
              <span>{t.nav.language}</span>
            </span>
          </button>
        </div>

        <a
          href={DOCKFLOW_META.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-nav__item"
          aria-label={t.nav.github}
        >
          <Github size={19} strokeWidth={1.85} aria-hidden="true" />
          <span className="dock-nav__label">
            <span>{t.nav.github}</span>
          </span>
        </a>

        <a
          href={DOCKFLOW_META.dmgUrl}
          rel="noopener noreferrer"
          className="dock-nav__item dock-nav__cta"
          data-sheen-btn
          aria-label={t.nav.downloadAria}
        >
          <Download size={18} strokeWidth={2} aria-hidden="true" />
          <span className="dock-nav__label">
            <span>{t.nav.download}</span>
          </span>
        </a>
      </nav>
    </header>
  );
}
