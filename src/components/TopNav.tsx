import { AppWindow, Download, Github, HelpCircle, Layers, ShieldCheck } from 'lucide-react';
import { DOCKFLOW_META } from '../data/dockflowData';

const DOCK_ITEMS = [
  { href: '#design', label: 'Возможности', icon: Layers },
  { href: '#smart-close', label: 'Закрытие', icon: AppWindow },
  { href: '#architecture', label: 'Безопасность', icon: ShieldCheck },
  { href: '#faq', label: 'FAQ', icon: HelpCircle },
];

/**
 * Compact bottom-center icon-only Dock.
 * Text labels are completely hidden at rest and smoothly expand when hovered/focused.
 */
export function TopNav() {
  return (
    <header className="dock-nav-wrap">
      <nav className="dock-nav" aria-label="Навигация по секциям">
        <a href="#hero" className="dock-nav__item dock-nav__brand" aria-label="DockFlow — наверх">
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark__win" />
            <span className="brand-mark__dock" />
          </span>
          <span className="dock-nav__label">
            <span>DockFlow</span>
          </span>
        </a>

        <span className="dock-nav__sep" aria-hidden="true" />

        {DOCK_ITEMS.map(({ href, label, icon: Icon }) => (
          <a key={href} href={href} className="dock-nav__item" aria-label={label}>
            <Icon size={19} strokeWidth={1.85} aria-hidden="true" />
            <span className="dock-nav__label">
              <span>{label}</span>
            </span>
          </a>
        ))}

        <span className="dock-nav__sep" aria-hidden="true" />

        <a
          href={DOCKFLOW_META.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-nav__item"
          aria-label="GitHub"
        >
          <Github size={19} strokeWidth={1.85} aria-hidden="true" />
          <span className="dock-nav__label">
            <span>GitHub</span>
          </span>
        </a>

        <a
          href={DOCKFLOW_META.dmgUrl}
          rel="noopener noreferrer"
          className="dock-nav__item dock-nav__cta"
          data-sheen-btn
          aria-label="Скачать DockFlow"
        >
          <Download size={18} strokeWidth={2} aria-hidden="true" />
          <span className="dock-nav__label">
            <span>Скачать</span>
          </span>
        </a>
      </nav>
    </header>
  );
}
