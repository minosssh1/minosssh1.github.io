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
import { localePath, useI18n } from '../i18n/I18nContext';
import { LOCALE_LIST } from '../i18n/translations';

const SECTION_IDS = ['#hero', '#design', '#smart-close', '#architecture', '#faq'] as const;

/**
 * Split 3-island TryGlance-style bottom Dock:
 *   [Brand]   [Section Links]   [Language · GitHub · Download]
 * Pure CSS synchronized hover expansion (pill widens before text fades in;
 * text fades out before pill narrows) — zero JS ResizeObserver jumping.
 */
export function TopNav() {
  const { locale, t } = useI18n();
  const [langOpen, setLangOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#hero');

  const langWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const els = SECTION_IDS.map((id) => document.querySelector(id)).filter(
      (el): el is Element => el !== null
    );
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        let bestId = '';
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestId = `#${entry.target.id}`;
          }
        }
        if (bestId) setActiveSection(bestId);
      },
      { rootMargin: '-28% 0px -36% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, []);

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
      <nav className="dock-nav-split" aria-label={t.nav.ariaNav}>
        {/* Island 1 — Brand */}
        <div className="dock-island dock-island--brand">
          <a
            href="#hero"
            className={`dock-nav__item dock-nav__brand ${activeSection === '#hero' ? 'is-current' : ''}`}
            aria-label={t.nav.brandAria}
          >
            <span className="brand-mark" aria-hidden="true">
              <span className="brand-mark__win" />
              <span className="brand-mark__dock" />
            </span>
            <span className="dock-nav__label">
              <span>DockFlow</span>
            </span>
            <span className="dock-nav__active-dot" aria-hidden="true" />
          </a>
        </div>

        {/* Island 2 — Sections */}
        <div className="dock-island dock-island--links">
          {dockItems.map(({ href, label, icon: Icon }) => (
            <a
              key={href}
              href={href}
              className={`dock-nav__item ${activeSection === href ? 'is-current' : ''}`}
              aria-label={label}
            >
              <Icon size={18} strokeWidth={1.65} aria-hidden="true" />
              <span className="dock-nav__label">
                <span>{label}</span>
              </span>
              <span className="dock-nav__active-dot" aria-hidden="true" />
            </a>
          ))}
        </div>

        {/* Island 3 — Actions (Language · GitHub · Download) */}
        <div className="dock-island dock-island--actions">
          <div className="dock-lang-wrap" ref={langWrapRef}>
            {langOpen && (
              <div className="dock-lang-menu" role="group" aria-label={t.nav.languageMenuAria}>
                {LOCALE_LIST.map((item) => {
                  const active = item.id === locale;
                  return (
                    <a
                      key={item.id}
                      href={localePath(item.id)}
                      lang={item.id === 'zh' ? 'zh-Hans' : item.id}
                      aria-current={active ? 'page' : undefined}
                      className={`dock-lang-option ${active ? 'is-active' : ''}`}
                      onClick={() => setLangOpen(false)}
                    >
                      <span>{item.nativeName}</span>
                      {active && <Check size={14} strokeWidth={2.4} aria-hidden="true" />}
                    </a>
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
              <Globe size={17} strokeWidth={1.65} aria-hidden="true" />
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
            <Github size={18} strokeWidth={1.65} aria-hidden="true" />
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
            <Download size={17} strokeWidth={1.75} aria-hidden="true" />
            <span className="dock-nav__label">
              <span>{t.nav.download}</span>
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}
