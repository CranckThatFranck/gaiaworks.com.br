import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Injeta o HTML das páginas legais no build, para que /privacidade/ e /termos/
 * tenham conteúdo no servidor (exigência do Google OAuth consent screen).
 * O bundle do cliente continua carregando e assume a página depois.
 */
const pages = [
  ['privacidade', 'PrivacidadePage'],
  ['termos', 'TermosPage'],
];

const entry = path.resolve('.ssr/ssr-entry.js');
if (!fs.existsSync(entry)) {
  throw new Error('SSR entry não encontrado — rode o build de SSR antes.');
}
const mod = await import(entry);

for (const [route, component] of pages) {
  const file = path.join('dist', route, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const markup = renderToStaticMarkup(createElement(mod[component]));
  const needle = '<div id="root"></div>';
  if (!html.includes(needle)) {
    throw new Error(`div#root vazio não encontrado em ${file}`);
  }
  const out = html.replace(needle, () => `<div id="root">${markup}</div>`);
  fs.writeFileSync(file, out);
  // Cópia em arquivo plano: faz /privacidade (sem barra) responder 200 em vez de 301.
  const flat = path.join('dist', `${route}.html`);
  fs.writeFileSync(flat, out);
  console.log(`prerender: ${file} + ${flat} -> ${out.length} bytes`);
}
