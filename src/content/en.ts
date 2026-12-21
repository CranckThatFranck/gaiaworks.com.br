/**
 * Conteúdo EN — copy final da Marketiza, 04/12/2026.
 * Fonte: kit-final/FINAL-gaiaworks-home-en.md + gaiaworks-site-content.json.
 * Inglês é o idioma padrão do site (raiz), usado por crawlers e visitantes fora do Brasil.
 */

export const enSite = {
  meta: {
    title: 'Gaia Works — technology that makes everyday work simpler',
    description:
      'Early-stage AI technology startup building scalable, proprietary software products. Negócio de Bolso: offline-first SaaS for micro-entrepreneurs (Android + web). Mali Thai: AI-powered language learning app. Gaia Vision AI: cognitive automation research. Founded 2025, Palhoça, Brazil.',
  },
  ui: {
    navAria: 'Page navigation',
    nav: { products: 'Products', team: 'Founding team', contact: 'Contact' },
    languageAria: 'Language',
    languagePt: 'Português (Brasil)',
    languageEn: 'English',
    ctaProduct: 'Learn more',
    ctaContact: 'Get in touch',
    footerLegalAria: 'Legal links',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    skipToContent: 'Skip to content',
  },
  hero: {
    brandAlt: 'Gaia Works',
    title: 'Technology that makes everyday work simpler.',
    paragraphs: [
      "Gaia Works is an early-stage AI technology startup that builds and operates its own scalable, proprietary software products, working with artificial intelligence. We build software for concrete problems: the small business owner who needs to sell and keep track of cash, the person who wants to learn a language without English-only material, and the automation of repetitive tasks that consume the time of people who produce.",
      "Our purpose is research and technology that make people's lives easier. We treat business as a means, not an end: every product starts from a real problem observed up close, is built with engineering care, and is designed to scale to thousands of users.",
    ],
    ctaPrimary: { label: 'See our products', href: '#products' },
    ctaSecondary: { label: 'Meet the founder', href: '#founding-team' },
  },
  about: {
    heading: 'What we do',
    paragraphs: [
      "Gaia Works builds and operates its own proprietary, scalable software products, with applied research in artificial intelligence as the technical foundation. We work in short cycles and hold three things as non-negotiable: the product must work without relying on a stable connection, the user's data belongs to the user, and the interface must be understandable without a manual.",
      'Part of our time goes to research that has not yet become a product — AI-assisted automation, models that run on the device itself, and ways to reduce friction between software and everyday tasks. The technical decisions behind our commercial products come from that work.',
    ],
  },
  team: {
    heading: 'Founding team',
    name: 'Francisco Oliveira',
    role: 'Founder, sole owner and technical lead',
    paragraphs: [
      'Francisco Oliveira is a software engineer and a postgraduate student in artificial intelligence. He founded Gaia Works on June 12, 2025 and is responsible for every part of the company: product definition, architecture and development, infrastructure, store publishing and user support.',
      'In practice, that means he is the author of Negócio de Bolso and Mali Thai, the decision-maker on technical matters, the contact point for personal data matters, and the contact for users, partners and authorities.',
      'Gaia Works is a Brazilian sole proprietorship (MEI — individual micro-entrepreneur). It has no co-founders, no employees, no contractors with a permanent engagement, and no investors. The company is bootstrapped and the entire operation is run by the founder.',
    ],
    backgroundTitle: 'Background',
    background: [
      'Software engineering, with professional experience in the field',
      'Postgraduate studies in artificial intelligence (in progress)',
      'Android (Kotlin/Jetpack Compose), Java/Spring back end, React front end and cloud infrastructure',
    ],
    contactLabel: 'Direct contact',
    contactEmail: 'contato@gaiaworks.com.br',
    closing:
      "The company is named after Gaia, the founder's Russian Blue cat — at his side since the first line of code.",
  },
  products: {
    heading: 'Products',
    items: [
      {
        id: 'negocio-de-bolso',
        name: 'Negócio de Bolso',
        tagline: 'management software for micro-entrepreneurs',
        paragraphs: [
          'Management software for micro-entrepreneurs, freelancers and small businesses, available for Android and web. It brings point of sale, inventory control, customer records, credit sales, service scheduling and financial reports into a single application that works without an internet connection and syncs when the connection returns.',
          "The free plan covers up to 100 products and 100 customers. The Premium plan adds unlimited records, a web dashboard, multi-user access and Gê, an AI assistant that analyses product margins and projects cash flow from the business's real data. Built on a scalable freemium SaaS model, Negócio de Bolso is designed to serve Brazil's large micro-entrepreneur market with a clear growth trajectory across Android and web.",
        ],
        href: 'https://negociodebolso.com',
        linkLabel: 'Learn more',
      },
      {
        id: 'mali-thai',
        name: 'Mali Thai',
        tagline: 'Thai for Portuguese speakers',
        paragraphs: [
          'An educational app for learning Thai, built from Portuguese rather than translated from English. It uses phonetic transcription adapted to Portuguese speakers, a writing canvas for the 44 consonants and the tones, a curriculum organised in modules from beginner to advanced level, and voice conversation practice with Mali, an AI-based tutor.',
        ],
        status: 'in development and testing. Not yet published on Google Play.',
        href: 'https://malithai.online',
        linkLabel: 'Learn more',
      },
      {
        id: 'gaia-vision-ai',
        name: 'Gaia Vision AI',
        tagline: 'research in assisted automation',
        paragraphs: [
          'A research and development effort in cognitive automation: agents able to operate graphical interfaces and carry out repetitive tasks on Android and Linux, under human supervision. This is applied research, with no commercial product released.',
        ],
      },
    ],
  },
  funding: {
    heading: 'How the company is funded',
    paragraphs: [
      'Gaia Works is a sole proprietorship, funded by its founder, with product revenue fully reinvested in development, infrastructure and maintenance of what is already live.',
      'That arrangement sets our pace: few fronts, done in depth, with an eye on sustainable growth and open to strategic investment as the products reach scale.',
      'As a technology startup, Gaia Works is actively developing the roadmap and foundation to pursue pre-seed investment as Negócio de Bolso reaches its next growth milestone.',
    ],
  },
  contact: {
    heading: 'Contact',
    paragraph: 'For product support, partnership or press enquiries:',
    email: 'contato@gaiaworks.com.br',
  },
  company: {
    heading: 'Company',
    items: [
      { label: 'Legal entity', value: '50.643.283 JOAO FRANCISCO DE OLIVEIRA NETO' },
      { label: 'Trade name', value: 'Gaia Works' },
      { label: 'CNPJ (Brazilian company registry)', value: '50.643.283/0001-68' },
      { label: 'Active since', value: '2025' },
      { label: 'Address', value: 'Rua Arcanjo Cândido da Silva, 702 — Praia de Fora, Palhoça/SC, 88138-300, Brazil' },
    ],
    phoneLabel: 'Phone',
    phone: '+55 48 93618-5461',
    phoneHref: '+5548936185461',
    emailLabel: 'E-mail',
    email: 'contato@gaiaworks.com.br',
  },
  footer: {
    line: 'Gaia Works · CNPJ 50.643.283/0001-68 · Palhoça/SC, Brazil · Since 2025',
    termsHref: '/en/termos/',
    privacyHref: '/en/privacidade/',
    email: 'contato@gaiaworks.com.br',
  },
} as const;

export type EnSite = typeof enSite;
