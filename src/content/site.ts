/**
 * Configuração central de marca e assets do site Gaia Works.
 *
 * Ponto único de troca de imagens: a Marketiza substitui os arquivos em
 * `public/src/img/` e/ou atualiza os caminhos aqui, sem tocar nos componentes.
 */

export const GAIA = {
  name: 'Gaia Works',
  tagline: 'Vender, controlar, crescer.',
  site: 'https://gaiaworks.com.br',
  contactEmail: 'contato@negociodebolso.com',
} as const;

/** Negócio de Bolso — produto principal da Gaia Works. */
export const NDB = {
  name: 'Negócio de Bolso',
  slogan: 'Vender, controlar, crescer.',
  url: 'https://negociodebolso.com',
  appUrl: 'https://app.negociodebolso.com',
  description:
    'PDV offline-first, controle de fiados, PIX Copia e Cola, cobrança no WhatsApp e o Gê, copiloto de IA que analisa margem e projeta o fluxo de caixa.',
  /** Troque pelos arquivos finais quando a Marketiza entregar. */
  logo: '/src/img/negócio de bolso - logo.png',
  icon: '/src/img/icone_negociodebolso.png',
  cover: '/src/img/negócio de bolso - logo.png',
  gallery: [
    {
      src: '/src/img/negócio de bolso - logo.png',
      alt: 'Identidade visual do Negócio de Bolso',
      caption: 'Marca e identidade',
    },
    {
      src: '/src/img/icone_negociodebolso.png',
      alt: 'Ícone do aplicativo Negócio de Bolso',
      caption: 'App Android',
    },
  ],
  highlights: [
    { title: 'PDV offline-first', desc: 'Venda mesmo sem internet; sincroniza quando volta.' },
    { title: 'Cobrança no WhatsApp', desc: 'Lembretes de fiado e recibos prontos.' },
    { title: 'PIX Copia e Cola', desc: 'Receba na hora, sem maquininha.' },
    { title: 'Gê, copiloto de IA', desc: 'Margem real e projeção de caixa.' },
  ],
} as const;

/** Mali Thai — próximo produto (teaser). */
export const MALI_THAI = {
  name: 'Mali Thai',
  tagline: 'Aprenda tailandês conversando.',
  status: 'Em breve',
  description:
    'Um jeito leve de aprender tailandês: lições curtas no estilo jogo e conversa por voz com a Mali, sua parceira de idiomas. Feito pela Gaia Works para quem quer viajar, trabalhar ou só se apaixonar pela Tailândia.',
  url: 'https://malithai.online',
  features: [
    { title: 'Lições diárias', desc: 'Ritmo de jogo, sem pressão e sem parede de gramática.' },
    { title: 'Conversa por voz', desc: 'Fale com a Mali e receba correção na hora.' },
    { title: 'Do zero ao dia a dia', desc: 'Frases reais para pedir comida, negociar e se virar em Bangkok.' },
  ],
} as const;

/** Rotas legais — precisam existir publicamente para o Google OAuth. */
export const LEGAL = {
  privacyPath: '/privacidade/',
  termsPath: '/termos/',
  privacyUrl: 'https://gaiaworks.com.br/privacidade/',
  termsUrl: 'https://gaiaworks.com.br/termos/',
  updatedAt: '2 de dezembro de 2026',
} as const;
