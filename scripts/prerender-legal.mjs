import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Injeta o HTML das páginas legais no build, para que /privacidade/ e /termos/
 * tenham conteúdo no servidor (exigência do Google OAuth consent screen).
 * O bundle do cliente continua carregando e assume a página depois.
 */
// As rotas legais são HTML estático puro (scripts/legal-static.mjs);
// aqui só a home precisa de pré-render, pois é a SPA React.
const pages = [['index', 'Home', true]];

const entries = ['.ssr/legal/ssr-entry.js', '.ssr/home/ssr-home.js'];
for (const e of entries) {
  if (!fs.existsSync(path.resolve(e))) {
    throw new Error(`SSR entry não encontrado: ${e} — rode o build de SSR antes.`);
  }
}
const mod = Object.assign(
  {},
  await import(path.resolve(entries[0])),
  await import(path.resolve(entries[1])),
);

for (const [route, component, isIndex] of pages) {
  const file = isIndex ? path.join('dist', 'index.html') : path.join('dist', route, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const markup = renderToStaticMarkup(createElement(mod[component]));
  const needle = '<div id="root"></div>';
  if (!html.includes(needle)) {
    throw new Error(`div#root vazio não encontrado em ${file}`);
  }
  const out = html.replace(needle, () => `<div id="root">${markup}</div>`);
  fs.writeFileSync(file, out);
  // Cópia em arquivo plano: faz /privacidade (sem barra) responder 200 em vez de 301.
  if (isIndex) {
    console.log(`prerender: ${file} -> ${out.length} bytes`);
    continue;
  }
  const flat = path.join('dist', `${route}.html`);
  fs.writeFileSync(flat, out);
  console.log(`prerender: ${file} + ${flat} -> ${out.length} bytes`);
}
