import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { DOCKFLOW_META } from '../data/dockflowData';
import { useI18n } from '../i18n/I18nContext';
import { MonochromeFlowCanvas } from '../components/MonochromeFlowCanvas';
import { DockFlowLiveWindow } from '../components/DockFlowLiveWindow';

export function HeroSection() {
  const { t } = useI18n();

  return (
    <section id="hero" className="hero">
      <div className="hero__backdrop">
        <MonochromeFlowCanvas variant="hero" />
        <div className="hero__fade" />
      </div>

      <div className="site-container hero__inner hero__inner--split">
        <div className="hero__copy">
          <h1 className="hero__title reveal revealed">
            {t.hero.titleLine1}
            <br />
            <span className="hero__title-muted">{t.hero.titleLine2}</span>
          </h1>

          <p className="hero__lead reveal revealed reveal-d1">{t.hero.lead}</p>

          <div className="hero__cta-row reveal revealed reveal-d2">
            <a
              href={DOCKFLOW_META.dmgUrl}
              rel="noopener noreferrer"
              className="pill-btn pill-btn--sheen"
              data-sheen-btn
            >
              <Download size={16} aria-hidden="true" />
              <span>{t.hero.downloadCta}</span>
              <span className="pill-btn__meta">v{DOCKFLOW_META.version}</span>
            </a>

            <a href="#design" className="pill-btn pill-btn--glass">
              <span>{t.hero.exploreCta}</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>

            <a
              href={DOCKFLOW_META.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--text"
            >
              <span>{t.hero.githubCta}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero__visual reveal revealed reveal-d3">
          <div className="hero-glass-aura" aria-hidden="true" />
          <DockFlowLiveWindow variant="hero" ariaLabel={t.hero.stageAria} />
        </div>
      </div>
    </section>
  );
}
