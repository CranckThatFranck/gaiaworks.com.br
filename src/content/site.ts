/**
 * Fonte de verdade do site institucional — conteúdo aprovado pela Marketiza
 * (pacote gaiaworks-site-content-package.md, 02/12/2026).
 *
 * Ponto único de troca de textos e imagens: os componentes apenas consomem.
 */

export const GAIA = {
  name: 'Gaia Works',
  site: 'https://gaiaworks.com.br',
  contactEmail: 'contato@gaiaworks.com.br',
  legalName: '50.643.283 JOAO FRANCISCO DE OLIVEIRA NETO (Gaia Works)',
  cnpj: '50.643.283/0001-68',
  address: 'Rua Arcanjo Cândido da Silva 702, Praia de Fora, Palhoça - SC, CEP 88138-300, Brasil',
  phone: '+55 48 93618-5461',
  phoneHref: '+5548936185461',
  founded: '2025',
  /** Ponto de contato para dados pessoais — MEI sem nomeação formal de DPO. */
  dataContact: 'Francisco Oliveira — contato@gaiaworks.com.br',
};

/** Negócio de Bolso — produto principal. */
export const NDB = {
  name: 'Negócio de Bolso',
  eyebrow: 'Produto principal',
  headline: 'Negócio de Bolso — a gestão do seu negócio, do jeito profissional.',
  subheadline:
    'Frente de caixa, estoque, clientes e finanças em um único sistema que funciona mesmo sem internet — no celular e no painel web, com o Gê, seu copiloto de IA, analisando seus números. Construído sobre um modelo SaaS freemium escalável, o Negócio de Bolso foi projetado para atender o grande mercado brasileiro de microempreendedores com uma trajetória clara de crescimento no Android e na web.',
  url: 'https://negociodebolso.com',
  playStore:
    'https://play.google.com/store/apps/details?id=com.negociodebolso.app',
  microcopy: 'Android e Web · Funciona offline · Feito por Gaia Works',
  logoDark: '/brand/logo_horizontal_dark.svg',
  logoLight: '/brand/logo_horizontal_light.svg',
  icon: '/brand/ic_wallet_icon_dark_512.svg',
  differentials: [
    {
      title: 'PDV e CRM offline-first',
      desc: 'Venda em segundos mesmo sem sinal. Estoque, clientes e caixa funcionam no aparelho e sincronizam automaticamente quando a conexão volta.',
      image: '/produtos/negocio-de-bolso/02_nova_venda_pdv_dark.png',
      alt: 'Tela de Nova Venda (PDV) do Negócio de Bolso funcionando offline',
    },
    {
      title: 'Cobrança automática no WhatsApp',
      desc: 'O contas a receber se organiza sozinho: fila inteligente de cobrança, lembretes automáticos e templates de mensagem prontos para vendas a prazo.',
      image: '/produtos/negocio-de-bolso/05_produtos_estoque_dark.png',
      alt: 'Tela de Produtos e Estoque com controle de valores a receber',
    },
    {
      title: 'PIX Copia e Cola',
      desc: 'Gere o código de pagamento na hora, dentro da venda, e confirme o recebimento sem sair do atendimento.',
      image: '/produtos/negocio-de-bolso/04_caixa_financeiro_dark.png',
      alt: 'Tela de Caixa e Financeiro com recebimentos por PIX',
    },
    {
      title: 'Ficha de Serviços e agendamentos',
      desc: 'Fichas técnicas e questionários personalizados por cliente, com agenda vinculada a serviços, horários e materiais utilizados.',
      image: '/produtos/negocio-de-bolso/07_servicos_agenda_dark.png',
      alt: 'Tela de Serviços e Agenda com fichas de atendimento',
    },
    {
      title: 'Multi-dispositivo em tempo real',
      desc: 'Celular no balcão, painel web no escritório: mesmos dados, sincronização ao vivo e painel de status de cada dispositivo.',
      image: '/produtos/negocio-de-bolso/06_clientes_fidelidade_dark.png',
      alt: 'Tela de Clientes e Fidelidade mostrando dados sincronizados entre dispositivos',
    },
    {
      title: 'IA Gê — seu copiloto de gestão',
      desc: 'Ele analisa a margem real dos seus produtos, aponta riscos e projeta o fluxo de caixa com base nos seus próprios números.',
      image: '/produtos/negocio-de-bolso/03_ge_ai_chat_dark.png',
      alt: 'Conversa com o Gê, copiloto de IA do Negócio de Bolso',
    },
  ],
  heroShot: {
    src: '/produtos/negocio-de-bolso/01_dashboard_home_dark.png',
    alt: 'Dashboard principal do Negócio de Bolso no tema escuro Obsidiana',
  },
  lightProof: [
    {
      src: '/produtos/negocio-de-bolso/08_dashboard_home_light.png',
      alt: 'Dashboard do Negócio de Bolso no tema claro Light Executive',
    },
    {
      src: '/produtos/negocio-de-bolso/09_produtos_light.png',
      alt: 'Tela de Produtos do Negócio de Bolso no tema claro',
    },
  ],
  plans: [
    { name: 'Gratuito', price: 'R$ 0', detail: 'até 100 produtos e 100 clientes, com uso offline no Android.' },
    {
      name: 'Premium',
      price: 'R$ 20,90/mês ou R$ 199,90/ano',
      detail: 'cadastros ilimitados, painel web, nuvem, multiusuário e o Gê completo.',
    },
  ],
  ctas: {
    primary: { label: 'Conhecer o Negócio de Bolso', href: 'https://negociodebolso.com' },
    secondary: {
      label: 'Baixar na Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.negociodebolso.app',
    },
  },
};

/** Mali Thai — teaser (em desenvolvimento). */
export const MALI_THAI = {
  name: 'Mali Thai',
  eyebrow: 'Em desenvolvimento',
  headline: 'Mali Thai — aprender tailandês, do zero, em português.',
  description:
    'Um app educativo para aprender tailandês de verdade: fonética adaptada para quem fala português, lousa caligráfica, 60 módulos do nível inicial ao avançado e conversa por voz com a Mali, nossa tutora de IA. Funciona offline para você estudar em qualquer lugar — inclusive a caminho da Tailândia.',
  pills: ['Fonética para lusófonos', '60 módulos (A1 ao C1)', 'Conversa por voz com a Mali'],
  cta: { label: 'Conhecer o Mali Thai', href: 'https://malithai.online' },
  badge: 'Em breve na Google Play',
  microcopy: 'Por Gaia Works',
  url: 'https://malithai.online',
};

/** Rotas legais — exigidas pela tela de consentimento OAuth do Google. */
export const LEGAL = {
  privacyPath: '/privacidade/',
  termsPath: '/termos/',
  updatedAt: '2 de dezembro de 2026',
  /** Confirmado por Francisco + DevOpsito (Google Auth Platform). */
  oauthAppName: 'OpenClaw Gaia Works',
  oauthContactEmail: 'matilhadagaia@gmail.com',
  revokeUrl: 'https://myaccount.google.com/permissions',
  /** Escopos autorizados na tela de consentimento, por classificação do Google. */
  scopeGroups: [
    {
      level: 'Restrito (restricted)',
      scopes: ['gmail.modify', 'gmail.send', 'gmail.labels', 'drive'],
    },
    {
      level: 'Sensível (sensitive)',
      scopes: ['calendar', 'documents', 'spreadsheets'],
    },
    {
      level: 'Não sensível (OIDC)',
      scopes: ['openid', 'userinfo.email', 'userinfo.profile'],
    },
  ],
  /** Finalidade declarada por serviço Google. */
  purposes: [
    {
      service: 'Gmail',
      scopes: 'gmail.modify · gmail.send · gmail.labels',
      purpose:
        'Ler as mensagens necessárias para executar a tarefa pedida, redigir e enviar e-mails em seu nome quando você solicitar e organizar rótulos e pastas.',
    },
    {
      service: 'Google Drive',
      scopes: 'drive',
      purpose:
        'Localizar, abrir, criar e organizar arquivos e pastas que você indicar durante a tarefa.',
    },
    {
      service: 'Google Docs',
      scopes: 'documents',
      purpose: 'Ler, criar e editar documentos solicitados por você.',
    },
    {
      service: 'Google Sheets',
      scopes: 'spreadsheets',
      purpose: 'Ler, criar e editar planilhas solicitadas por você.',
    },
    {
      service: 'Google Agenda',
      scopes: 'calendar',
      purpose:
        'Consultar calendários e eventos, verificar disponibilidade e criar ou ajustar compromissos quando pedido.',
    },
    {
      service: 'Identidade (OIDC)',
      scopes: 'openid · userinfo.email · userinfo.profile',
      purpose:
        'Identificar a conta autorizada (identificador, nome, e-mail e foto de perfil) para autenticar a conexão.',
    },
  ],
};
