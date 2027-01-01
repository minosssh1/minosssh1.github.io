import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from '../src/App';
import { I18nProvider, localePath } from '../src/i18n/I18nContext';
import { LOCALE_LIST, TRANSLATIONS, type LocaleId } from '../src/i18n/translations';

const origin = 'https://minosssh1.github.io';
const ogLocales = { ru: 'ru_RU', en: 'en_US', uk: 'uk_UA', zh: 'zh_CN' };
const url = (id: LocaleId) => origin + localePath(id);
const template = await readFile('dist/index.html', 'utf8');
const seo = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
const root = '<div id="root"></div>';
if (!seo.test(template) || !template.includes(root) || !template.includes('src="/assets/')) {
  throw new Error('Expected the root Pages build and HTML template markers');
}

function Head({ id }: { id: LocaleId }) {
  const { title, description } = TRANSLATIONS[id].meta;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url(id)} />
      {LOCALE_LIST.map(({ id: other }) => (
        <link key={other} rel="alternate" hrefLang={TRANSLATIONS[other].meta.htmlLang} href={url(other)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={url('en')} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="DockFlow" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url(id)} />
      <meta property="og:locale" content={ogLocales[id]} />
      {LOCALE_LIST.filter(item => item.id !== id).map(({ id: other }) => (
        <meta key={other} property="og:locale:alternate" content={ogLocales[other]} />
      ))}
      <meta property="og:image" content={origin + '/assets/dockflow-icon.png'} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="256" />
      <meta property="og:image:height" content="256" />
      <meta property="og:image:alt" content="DockFlow" />
      <meta name="twitter:card" content="summary" />
    </>
  );
}

for (const { id } of LOCALE_LIST) {
  const t = TRANSLATIONS[id];
  const head = renderToStaticMarkup(<Head id={id} />).replaceAll('><', '>\n    <');
  const body = renderToString(<I18nProvider locale={id} t={t}><App /></I18nProvider>);
  const data = JSON.stringify(t).replaceAll('<', '\\u003c');
  const html = template
    .replace('<html lang="ru">', `<html lang="${t.meta.htmlLang}" data-concept="air">`)
    .replace(seo, () => head)
    .replace(root, () => `<div id="root">${body}</div>\n    <script type="application/json" id="page-data">${data}</script>`);
  const dir = 'dist' + localePath(id);
  await mkdir(dir, { recursive: true });
  await writeFile(dir + 'index.html', html);
}

const entries = LOCALE_LIST.map(({ id }) => `  <url><loc>${url(id)}</loc></url>`).join('\n');
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`);
