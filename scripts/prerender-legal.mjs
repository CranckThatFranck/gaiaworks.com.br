import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Pré-render da home em PT-BR (dist/index.html) e EN (dist/en/index.html).
 * As páginas legais continuam em HTML estático puro (scripts/legal-static.mjs).
 */
const entries = ['.ssr/legal/ssr-entry.js', '.ssr/home/ssr-home.js'];
for (const e of entries) {
  if (!fs.existsSync(path.resolve(e))) {
    throw new Error('SSR entry não encontrado: ' + e + ' — rode o build de SSR antes.');
  }
}
const mod = Object.assign(
  {},
  await import(path.resolve(entries[0])),
  await import(path.resolve(entries[1])),
);

const Home = mod.Home;
if (typeof Home !== 'function') {
  throw new Error('Componente Home não exportado pelo entry SSR da home.');
}

const NEEDLE = '<div id="root"></div>';
const baseHtml = fs.readFileSync(path.join('dist', 'index.html'), 'utf8');
if (!baseHtml.includes(NEEDLE)) {
  throw new Error('div#root vazio não encontrado em dist/index.html');
}

const render = (locale) => renderToStaticMarkup(createElement(Home, { locale }));

const inject = (html, locale) => {
  const markup = render(locale);
  return html.replace(NEEDLE, () => '<div id="root">' + markup + '</div>');
};

// PT-BR — raiz
const ptHtml = inject(baseHtml, 'pt');
fs.writeFileSync(path.join('dist', 'index.html'), ptHtml);
console.log('prerender: dist/index.html -> ' + ptHtml.length + ' bytes');

// EN — /en/
const TITLE_EN = 'Gaia Works — product studio and research in artificial intelligence';
const DESC_EN =
  'Gaia Works is a product studio and research lab in artificial intelligence. We build software for concrete problems: Negócio de Bolso, Mali Thai and applied research.';

let enHtml = baseHtml
  .replace('<html lang="pt-BR">', '<html lang="en">')
  .replace(/<title>[\s\S]*?<\/title>/, '<title>' + TITLE_EN + '</title>')
  .replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    '<meta name="description" content="' + DESC_EN + '" />',
  )
  .replace(
    '<link rel="canonical" href="https://gaiaworks.com.br/" />',
    '<link rel="canonical" href="https://gaiaworks.com.br/en/" />',
  );
enHtml = inject(enHtml, 'en');
fs.mkdirSync(path.join('dist', 'en'), { recursive: true });
fs.writeFileSync(path.join('dist', 'en', 'index.html'), enHtml);
console.log('prerender: dist/en/index.html -> ' + enHtml.length + ' bytes');
