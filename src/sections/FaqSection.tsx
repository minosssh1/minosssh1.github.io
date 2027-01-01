import { ChevronDown, Download, ExternalLink } from 'lucide-react';
import { DOCKFLOW_META } from '../data/dockflowData';
import { useI18n } from '../i18n/I18nContext';

/**
 * Localized editorial heading + compact 3-step install guide inside sticky left aside.
 */
export function FaqSection() {
  const { t } = useI18n();

  return (
    <section id="faq" className="section-faq">
      <div className="site-container faq-grid">
        <aside className="faq-aside reveal">
          <h2 className="faq-title-clean">
            {t.faq.titleLine1}
            <br />
            <strong>{t.faq.titleStrong}</strong>
          </h2>

          <ol className="faq-install">
            {t.faq.installSteps.map((step) => (
              <li key={step.num} className="faq-install__item">
                <span className="faq-install__num">{step.num}</span>
                <div>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className="faq-aside__actions">
            <a
              href={DOCKFLOW_META.dmgUrl}
              rel="noopener noreferrer"
              className="pill-btn pill-btn--sheen"
              data-sheen-btn
            >
              <Download size={16} aria-hidden="true" />
              <span>{t.faq.downloadDmg}</span>
            </a>
            <a
              href={DOCKFLOW_META.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--glass"
            >
              <span>{t.faq.github}</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </aside>

        <div className="faq-list reveal reveal-d1">
          {t.faq.items.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>
                <span>{item.q}</span>
                <ChevronDown size={20} className="faq-item__chev" aria-hidden="true" />
              </summary>
              <p className="faq-item__body">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
