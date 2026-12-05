import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Pré-render das duas homes, sem depender de JS no cliente:
 *   dist/index.html     -> EN (idioma padrão, raiz)
 *   dist/pt/index.html  -> PT-BR
 *   dist/en/index.html  -> redirect para a raiz (URL antiga)
 * Legais: HTML estático puro em scripts/legal-static.mjs.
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
const inject = (html, locale) =>
  html.replace(NEEDLE, () => '<div id="root">' + render(locale) + '</div>');

// EN na raiz
const enHtml = inject(baseHtml, 'en');
fs.writeFileSync(path.join('dist', 'index.html'), enHtml);
console.log('prerender: dist/index.html (EN) -> ' + enHtml.length + ' bytes');

// PT em /pt/
const TITLE_PT = 'Gaia Works — tecnologia que simplifica o dia a dia';
const DESC_PT =
  'Estúdio de produto e pesquisa em inteligência artificial. Criamos o Negócio de Bolso (gestão para microempreendedores), o Mali Thai (tailandês para lusófonos) e pesquisa em automação assistida. Fundada em 2025, no Brasil.';

let ptHtml = baseHtml
  .replace('<html lang="en">', '<html lang="pt-BR">')
  .replace(/<title>[\s\S]*?<\/title>/, '<title>' + TITLE_PT + '</title>')
  .replace(/<meta\s+name="description"[\s\S]*?\/>/, '<meta name="description" content="' + DESC_PT + '" />')
  .replace(
    '<link rel="canonical" href="https://gaiaworks.com.br/" />',
    '<link rel="canonical" href="https://gaiaworks.com.br/pt/" />',
  )
  .replace(
    '<meta property="og:url" content="https://gaiaworks.com.br/" />',
    '<meta property="og:url" content="https://gaiaworks.com.br/pt/" />',
  );
ptHtml = inject(ptHtml, 'pt');
fs.mkdirSync(path.join('dist', 'pt'), { recursive: true });
fs.writeFileSync(path.join('dist', 'pt', 'index.html'), ptHtml);
console.log('prerender: dist/pt/index.html (PT) -> ' + ptHtml.length + ' bytes');

// /en (URL antiga): mesma home EN pré-renderizada, canonical para a raiz e noindex.
// Assim nem crawler nem revisor recebem página vazia; o conteúdo canônico continua em /.
let enAlias = enHtml
  .replace(
    '<link rel="canonical" href="https://gaiaworks.com.br/" />',
    '<link rel="canonical" href="https://gaiaworks.com.br/" /><meta name="robots" content="noindex, follow" />',
  );
fs.mkdirSync(path.join('dist', 'en'), { recursive: true });
fs.writeFileSync(path.join('dist', 'en', 'index.html'), enAlias);
console.log('prerender: dist/en/index.html (alias EN, noindex) -> ' + enAlias.length + ' bytes');
