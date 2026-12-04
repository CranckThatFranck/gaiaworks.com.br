import fs from 'node:fs';
import path from 'node:path';

/**
 * Gera /privacidade, /termos (PT) e /privacy, /terms (EN) como HTML estático
 * autocontido, a partir dos documentos aprovados pela Marketiza.
 * Exigência do Google OAuth consent screen: conteúdo no HTML servido.
 */

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(https?:\/\/[^\s<),]+)/g, '<a href="$1">$1</a>');

function mdToHtml(text) {
  const out = [];
  let inList = false;
  const closeList = () => {
    if (inList) {
      out.push('</ul>');
      inList = false;
    }
  };
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) {
      closeList();
      continue;
    }
    if (line === '---') {
      closeList();
      out.push('<hr />');
      continue;
    }
    if (line.startsWith('### ')) {
      closeList();
      out.push('<h3>' + inline(line.slice(4)) + '</h3>');
      continue;
    }
    if (line.startsWith('## ')) {
      closeList();
      out.push('<h2>' + inline(line.slice(3)) + '</h2>');
      continue;
    }
    if (line.startsWith('# ')) {
      closeList();
      out.push('<h1>' + inline(line.slice(2)) + '</h1>');
      continue;
    }
    if (line.startsWith('- ')) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      out.push('<li>' + inline(line.slice(2)) + '</li>');
      continue;
    }
    closeList();
    out.push('<p>' + inline(line) + '</p>');
  }
  closeList();
  return out.join('\n');
}

function makeDoc(mdFile) {
  const md = fs.readFileSync(path.resolve(mdFile), 'utf8');
  return (marker) => {
    const start = md.indexOf(marker);
    if (start < 0) throw new Error('Seção não encontrada: ' + marker);
    const rest = md.slice(start + marker.length);
    const nextIdx = rest.search(/\n# /);
    return (nextIdx >= 0 ? rest.slice(0, nextIdx) : rest).trim();
  };
}

const page = (opts) => `<!doctype html>
<html lang="${opts.lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${opts.title} — Gaia Works</title>
    <meta name="description" content="${opts.title} da Gaia Works para a integração com Serviços Google (OpenClaw)." />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
    <style>
      :root { color-scheme: dark; }
      * { box-sizing: border-box; }
      body { margin: 0; background: #05050A; color: #D8DEE9; font: 16px/1.7 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
      header { border-bottom: 1px solid rgba(255,255,255,.06); background: rgba(10,15,26,.8); }
      .bar { max-width: 880px; margin: 0 auto; padding: 20px 20px; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
      .brand { color: #fff; font-weight: 700; text-decoration: none; letter-spacing: -.01em; }
      nav a { color: #9CA3AF; text-decoration: none; font-size: 14px; margin-left: 20px; }
      nav a:hover { color: #fff; }
      main { max-width: 880px; margin: 0 auto; padding: 56px 20px 96px; }
      .eyebrow { color: #60A5FA; font-size: 11px; letter-spacing: .3em; text-transform: uppercase; font-weight: 600; margin: 0 0 20px; }
      h1 { color: #fff; font-size: 40px; line-height: 1.15; letter-spacing: -.02em; margin: 0 0 24px; }
      h2 { color: #fff; font-size: 24px; line-height: 1.25; margin: 44px 0 12px; }
      h3 { color: #fff; font-size: 18px; margin: 28px 0 8px; }
      p { margin: 0 0 14px; }
      ul { margin: 0 0 18px; padding-left: 22px; }
      li { margin-bottom: 8px; }
      strong { color: #F3F4F6; }
      a { color: #93C5FD; }
      hr { border: 0; border-top: 1px solid rgba(255,255,255,.07); margin: 40px 0; }
      footer { border-top: 1px solid rgba(255,255,255,.06); color: #6B7280; font-size: 13px; }
      footer .bar { display: block; padding: 28px 20px; }
    </style>
  </head>
  <body>
    <header>
      <div class="bar">
        <a class="brand" href="${opts.homeHref}">Gaia Works</a>
        <nav aria-label="${opts.navAria}">${opts.navLinks}</nav>
      </div>
    </header>
    <main>
      <p class="eyebrow">${opts.eyebrow}</p>
      <h1>${opts.title}</h1>
${opts.body}
    </main>
    <footer>
      <div class="bar">
        <p>${opts.footerLine}</p>
        <p>${opts.footerLinks}</p>
      </div>
    </footer>
  </body>
</html>
`;

const ptSections = makeDoc('content/legal-gaiaworks.md');
const enSections = makeDoc('content/legal-gaiaworks-en.md');

const PT = {
  lang: 'pt-BR',
  homeHref: '/pt/',
  navAria: 'Links legais',
  navLinks: '<a href="/privacidade">Privacidade</a><a href="/termos">Termos de Uso</a>',
  eyebrow: 'Documento legal',
  footerLine: 'Gaia Works · CNPJ 50.643.283/0001-68 · Palhoça/SC, Brasil · Desde 2023',
  footerLinks: '<a href="/privacidade">Privacidade</a> · <a href="/termos">Termos de Uso</a> · contato@gaiaworks.com.br',
};

const EN = {
  lang: 'en',
  homeHref: '/',
  navAria: 'Legal links',
  navLinks: '<a href="/en/privacidade">Privacy Policy</a><a href="/en/termos">Terms of Service</a>',
  eyebrow: 'Legal document',
  footerLine: 'Gaia Works · CNPJ 50.643.283/0001-68 · Palhoça/SC, Brazil · Since 2023',
  footerLinks: '<a href="/en/privacidade">Privacy Policy</a> · <a href="/en/termos">Terms of Service</a> · contato@gaiaworks.com.br',
};

const pages = [
  { route: 'privacidade', title: 'Política de Privacidade', body: ptSections('# /privacidade — Política de Privacidade'), doc: PT },
  { route: 'termos', title: 'Termos de Uso', body: ptSections('# /termos — Termos de Uso'), doc: PT },
  { route: 'en/privacidade', title: 'Privacy Policy', body: enSections('# Privacy Policy'), doc: EN },
  { route: 'en/termos', title: 'Terms of Service', body: enSections('# Terms of Service'), doc: EN },
];

for (const { route, title, body, doc } of pages) {
  const html = page({ ...doc, title, body: mdToHtml(body) });
  const dir = path.join('dist', route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  fs.writeFileSync(path.join('dist', route + '.html'), html);
  // Mantém os arquivos-fonte (entradas MPA do Vite) sincronizados com o publicado.
  fs.mkdirSync(route, { recursive: true });
  fs.writeFileSync(path.join(route, 'index.html'), html);
  console.log('legal-html: /' + route + ' -> ' + html.length + ' bytes');
}
