import React from 'react';
import { GAIA, LEGAL } from '../content/site';

type LegalLayoutProps = {
  title: string;
  intro: string;
  children: React.ReactNode;
};

export const LegalLayout: React.FC<LegalLayoutProps> = ({ title, intro, children }) => {
  return (
    <div className="min-h-screen bg-[#05050A] text-platinum font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <header className="border-b border-white/5 bg-[#0a0f1a]/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 py-6 flex items-center justify-between gap-4">
          <a href="/" className="text-white font-semibold tracking-tight hover:text-blue-300 transition-colors">
            {GAIA.name}
          </a>
          <nav aria-label="Links legais" className="flex items-center gap-6">
            <a href={LEGAL.privacyPath} className="text-sm text-gray-400 hover:text-white transition-colors">
              Privacidade
            </a>
            <a href={LEGAL.termsPath} className="text-sm text-gray-400 hover:text-white transition-colors">
              Termos de Uso
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400 font-semibold mb-6">Documento legal</p>
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">{title}</h1>
        <p className="text-gray-400 text-lg leading-relaxed mb-4">{intro}</p>
        <p className="text-sm text-gray-500 mb-12">Última atualização: {LEGAL.updatedAt}</p>

        <div className="space-y-10 text-gray-300 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mb-3 [&_h2]:mt-10 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mb-2 [&_h3]:mt-6 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_li]:text-gray-300 [&_a]:text-blue-300 [&_a]:underline hover:[&_a]:text-blue-200">
          {children}
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 text-sm text-gray-500">
          <p>
            Dúvidas sobre este documento? Escreva para{' '}
            <a className="text-blue-300 underline" href={`mailto:${LEGAL.oauthContactEmail}`}>
              {LEGAL.oauthContactEmail}
            </a>
            .
          </p>
          <p className="mt-2">
            {GAIA.name} · Palhoça/SC · Brasil ·{' '}
            <a className="text-blue-300 underline" href="/">
              gaiaworks.com.br
            </a>
          </p>
        </div>
      </main>
    </div>
  );
};
