/**
 * Institutional content — EN (international default, used by /en and by crawlers).
 * Mirrors src/content/pt.ts. Swap-in point for Marketiza's EN copy.
 */

import type { Dict } from './pt';

export const en: Dict = {
  GAIA: {
    name: 'Gaia Works',
    site: 'https://gaiaworks.com.br',
    contactEmail: 'contato@gaiaworks.com.br',
    legalName: '50.643.283 JOAO FRANCISCO DE OLIVEIRA NETO (Gaia Works)',
    cnpj: '50.643.283/0001-68',
    address: 'Rua Arcanjo Candido da Silva 702, Praia de Fora, Palhoca - SC, CEP 88138-300, Brazil',
    phone: '+55 48 93618-5461',
    phoneHref: '+5548936185461',
    founded: '2023',
    dataContact: 'Francisco Oliveira — contato@gaiaworks.com.br',
  },
  NDB: {
    name: 'Negócio de Bolso',
    eyebrow: 'Flagship product',
    headline: 'Negócio de Bolso — running your business like a professional.',
    subheadline:
      'Point of sale, inventory, customers and finances in a single system that keeps working without internet — on the phone and on the web dashboard, with Gê, your AI copilot, reading your numbers.',
    url: 'https://negociodebolso.com',
    playStore: 'https://play.google.com/store/apps/details?id=com.negociodebolso.app',
    microcopy: 'Android and Web · Works offline · Built by Gaia Works',
    logoDark: '/brand/logo_horizontal_dark.svg',
    logoLight: '/brand/logo_horizontal_light.svg',
    mark: '/brand/ic_wallet_metal_mark.svg',
    icon: '/brand/ic_wallet_icon_dark_512.svg',
    differentials: [
      {
        title: 'Offline-first POS and CRM',
        desc: 'Close a sale in seconds with no signal. Inventory, customers and cash stay on the device and sync automatically when the connection returns.',
        image: '/produtos/negocio-de-bolso/02_nova_venda_pdv_dark.png',
        alt: 'Negócio de Bolso new sale (POS) screen working offline',
      },
      {
        title: 'Automatic WhatsApp billing',
        desc: 'Accounts receivable organise themselves: a smart collection queue, automatic reminders and message templates ready for instalment sales.',
        image: '/produtos/negocio-de-bolso/05_produtos_estoque_dark.png',
        alt: 'Products and inventory screen with receivables control',
      },
      {
        title: 'PIX Copy and Paste',
        desc: 'Generate the payment code on the spot, inside the sale, and confirm receipt without leaving the customer.',
        image: '/produtos/negocio-de-bolso/04_caixa_financeiro_dark.png',
        alt: 'Cash and finance screen with PIX receipts',
      },
      {
        title: 'Service records and scheduling',
        desc: 'Technical records and questionnaires tailored per customer, with an agenda linked to services, time slots and materials used.',
        image: '/produtos/negocio-de-bolso/07_servicos_agenda_dark.png',
        alt: 'Services and agenda screen with service records',
      },
      {
        title: 'Real-time multi-device',
        desc: 'Phone at the counter, web dashboard in the office: same data, live sync and a status view for every device.',
        image: '/produtos/negocio-de-bolso/06_clientes_fidelidade_dark.png',
        alt: 'Customers and loyalty screen showing data synced across devices',
      },
      {
        title: 'Gê AI — your management copilot',
        desc: 'It reads the real margin on your products, flags risks and projects cash flow from your own numbers.',
        image: '/produtos/negocio-de-bolso/03_ge_ai_chat_dark.png',
        alt: 'Conversation with Gê, the Negócio de Bolso AI copilot',
      },
    ],
    heroShot: {
      src: '/produtos/negocio-de-bolso/01_dashboard_home_dark.png',
      alt: 'Negócio de Bolso main dashboard in the Obsidiana dark theme',
    },
    lightProof: [
      {
        src: '/produtos/negocio-de-bolso/08_dashboard_home_light.png',
        alt: 'Negócio de Bolso dashboard in the Light Executive theme',
      },
      {
        src: '/produtos/negocio-de-bolso/09_produtos_light.png',
        alt: 'Negócio de Bolso products screen in the light theme',
      },
    ],
    plans: [
      { name: 'Free', price: 'R$ 0', detail: 'up to 100 products and 100 customers, with offline use on Android.' },
      {
        name: 'Premium',
        price: 'R$ 20.90/month or R$ 199.90/year',
        detail: 'unlimited records, web dashboard, cloud sync, multiple users and the full Gê copilot.',
      },
    ],
    ctas: {
      primary: { label: 'Explore Negócio de Bolso', href: 'https://negociodebolso.com' },
      secondary: {
        label: 'Get it on Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.negociodebolso.app',
      },
    },
  },
  MALI_THAI: {
    name: 'Mali Thai',
    eyebrow: 'In development',
    headline: 'Mali Thai — learn Thai from scratch, in Portuguese.',
    description:
      'An education app for learning Thai for real: phonetics adapted for Portuguese speakers, handwriting board, 60 modules from beginner to advanced and voice conversation with Mali, our AI tutor. It works offline so you can study anywhere — including on the way to Thailand.',
    pills: ['Phonetics for Portuguese speakers', '60 modules (A1 to C1)', 'Voice chat with Mali'],
    cta: { label: 'Explore Mali Thai', href: 'https://malithai.online' },
    badge: 'Coming soon to Google Play',
    microcopy: 'By Gaia Works',
    url: 'https://malithai.online',
  },
  LEGAL: {
    privacyPath: '/privacidade/',
    termsPath: '/termos/',
    updatedAt: 'December 2, 2026',
    oauthAppName: 'OpenClaw Gaia Works',
    oauthContactEmail: 'matilhadagaia@gmail.com',
    revokeUrl: 'https://myaccount.google.com/permissions',
    scopeGroups: [
      { level: 'Restricted', scopes: ['gmail.modify', 'gmail.send', 'gmail.labels', 'drive'] },
      { level: 'Sensitive', scopes: ['calendar', 'documents', 'spreadsheets'] },
      { level: 'Non-sensitive (OIDC)', scopes: ['openid', 'userinfo.email', 'userinfo.profile'] },
    ],
    purposes: [
      {
        service: 'Gmail',
        scopes: 'gmail.modify · gmail.send · gmail.labels',
        purpose:
          'Read the messages needed to carry out the requested task, draft and send emails on your behalf when you ask, and organise labels and folders.',
      },
      {
        service: 'Google Drive',
        scopes: 'drive',
        purpose: 'Find, open, create and organise the files and folders you point to during the task.',
      },
      { service: 'Google Docs', scopes: 'documents', purpose: 'Read, create and edit documents you request.' },
      { service: 'Google Sheets', scopes: 'spreadsheets', purpose: 'Read, create and edit spreadsheets you request.' },
      {
        service: 'Google Calendar',
        scopes: 'calendar',
        purpose: 'Check calendars and events, verify availability and create or adjust appointments when asked.',
      },
      {
        service: 'Identity (OIDC)',
        scopes: 'openid · userinfo.email · userinfo.profile',
        purpose: 'Identify the authorised account (identifier, name, email and profile picture) to authenticate the connection.',
      },
    ],
  },
  HOME: {
    eyebrow: 'Product studio and research in artificial intelligence',
    headline: 'Technology that simplifies the daily work of people who build.',
    paragraphs: [
      'Gaia Works is a product studio and research lab in artificial intelligence. We build software for concrete problems: the micro-entrepreneur who needs to sell and keep track of cash, the person who wants to learn a language without relying on English-only material, and the automation of repetitive tasks that eat the time of people who produce.',
      'Our purpose is research and technology that make life easier. We treat business as a means, not an end: every product starts from a real problem observed up close, is built with engineering care and is maintained sustainably.',
    ],
    links: [
      { label: 'See the products', href: '#produtos' },
      { label: 'Founding team', href: '#equipe-fundadora' },
      { label: 'Talk to us', href: '#empresa' },
    ],
  },
  ABOUT: {
    eyebrow: 'What we do',
    title: 'Our own products, built on applied research',
    paragraphs: [
      'Gaia Works develops and operates its own software products, with applied research in artificial intelligence as the technical foundation. We work in short cycles, with attention to three things we consider non-negotiable: the product works without depending on a stable connection, the user data belongs to the user, and the interface is understandable without a manual.',
      'Part of our time goes to research that has not become a product yet — investigating AI-assisted automation, models that run on the device itself and ways to reduce friction between software and everyday tasks. The technical decisions behind our commercial products come out of that work.',
    ],
  },
  FOUNDER: {
    eyebrow: 'Founding team',
    title: 'Founding team',
    name: 'Francisco Oliveira',
    role: 'founder, sole partner and technical lead',
    paragraphs: [
      'Francisco Oliveira is a software engineer and a graduate student in artificial intelligence. He founded Gaia Works in 2023 and is responsible for every front of the company: product definition, architecture and development, infrastructure, store publishing and user support.',
      'In practice, that means he is the author of Negócio de Bolso and Mali Thai, the person behind the technical decisions and the contact point for personal data, as well as the contact for users, partners and authorities.',
      'Gaia Works is a sole proprietorship: it has no other partners, employees or permanently contracted providers. The entire operation is run by the founder.',
    ],
    formationTitle: 'Education and technical background',
    formation: [
      'Software engineering, with professional experience in the field',
      'Graduate studies in artificial intelligence (in progress)',
      'Android development (Kotlin/Jetpack Compose), Java/Spring back end, React front end and cloud infrastructure',
    ],
    contacts: [{ label: 'contato@gaiaworks.com.br', href: 'mailto:contato@gaiaworks.com.br' }],
  },
  FUNDING: {
    eyebrow: 'How the company sustains itself',
    title: 'Revenue reinvested, a sustainable pace',
    paragraphs: [
      'Gaia Works is a sole proprietorship funded by its own founder, with product revenue fully reinvested in development, infrastructure and the maintenance of what is already live.',
      'That arrangement sets our pace: few fronts, done in depth, with no rush to scale.',
    ],
  },
  GAIA_VISION: {
    name: 'Gaia Vision AI',
    tagline: 'Research in assisted automation',
    description:
      'A research and development front in cognitive automation: agents able to operate graphical interfaces and carry out repetitive tasks on Android and Linux, under human supervision. This is applied research, with no commercial product released.',
  },
  FOOTER_LINE: 'Gaia Works · CNPJ 50.643.283/0001-68 · Palhoça/SC, Brazil · Since 2023',
  MALI_STATUS: 'In development and testing. Not yet published on Google Play.',
  UI: {
    navAria: 'Page navigation',
    scrollHint: 'Scroll to explore',
    research: 'Research',
    companyTitle: 'Company',
    labels: {
      legalName: 'Legal name',
      tradeName: 'Trade name',
      cnpj: 'CNPJ',
      founded: 'Founded',
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
    },
    plansTitle: 'Plans, no fine print',
    maliHeadline: ['Mali', 'Thai', '— learn Thai from scratch, in Portuguese.'],
    maliCardTitle: 'สวัสดี',
    maliCardBody:
      '“Sawasdee” — the first of the 60 modules. Phonetics written for Portuguese speakers, without relying on confusing transliteration.',
    maliCardFooter: 'Short lessons, handwriting board and voice conversation with Mali.',
    ctaBadge: 'Official launch: first half of 2026',
    ctaHeading: 'Ready to transform',
    ctaHeadingTail: 'your business?',
    ctaParagraph:
      'Join us on the journey of empowering independent work through accessible technology.',
    ctaButton: 'Meet Negócio de Bolso',
    footerLegalAria: 'Legal links',
    privacyLabel: 'Privacy',
    termsLabel: 'Terms of Use',
    founderPhotoAlt: 'Francisco Oliveira, founder of Gaia Works',
    ndbLogoAlt: 'Negócio de Bolso horizontal logo',
    languageAria: 'Site language',
    languagePt: 'Português',
    languageEn: 'English',
    skipToContent: 'Skip to content',
  },
};
