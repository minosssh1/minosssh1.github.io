import { Download } from 'lucide-react';
import { DOCKFLOW_META } from '../data/dockflowData';
import { useI18n } from '../i18n/I18nContext';
import { MonochromeFlowCanvas } from '../components/MonochromeFlowCanvas';

export function FooterSection() {
  const { t } = useI18n();

  return (
    <footer className="site-footer">
      <div className="site-footer__backdrop">
        <MonochromeFlowCanvas variant="footer" />
      </div>

      <div className="site-footer__content reveal">
        <div className="site-footer__brand">
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark__win" />
            <span className="brand-mark__dock" />
          </span>
          <span>DockFlow</span>
        </div>

        <p className="site-footer__lead">
          {DOCKFLOW_META.requirementsShort} · {DOCKFLOW_META.requirementsArch} · v{DOCKFLOW_META.version}
        </p>

        <a
          href={DOCKFLOW_META.dmgUrl}
          rel="noopener noreferrer"
          className="pill-btn pill-btn--sheen"
          data-sheen-btn
        >
          <Download size={16} aria-hidden="true" />
          <span>{t.footer.downloadCta}</span>
        </a>

        <div className="site-footer__meta">
          <a href={DOCKFLOW_META.repoUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={DOCKFLOW_META.releasesUrl} target="_blank" rel="noopener noreferrer">
            Releases
          </a>
          <a href={DOCKFLOW_META.issuesUrl} target="_blank" rel="noopener noreferrer">
            {t.footer.reportBug}
          </a>
          <a href={DOCKFLOW_META.licenseUrl} target="_blank" rel="noopener noreferrer">
            {DOCKFLOW_META.license}
          </a>
          <span>© 2026 minosssh1</span>
        </div>
      </div>
    </footer>
  );
}
