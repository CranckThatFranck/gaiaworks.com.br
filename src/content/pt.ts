/**
 * Conteúdo institucional — PT-BR (default).
 * Ponto único de troca de textos: os componentes consomem via useContent().
 */

import { GAIA, NDB, MALI_THAI, LEGAL } from './site';
import { HOME, ABOUT, FOUNDER, FUNDING, GAIA_VISION, FOOTER_LINE, MALI_STATUS } from './institucional';

export const pt = {
  GAIA,
  NDB,
  MALI_THAI,
  LEGAL,
  HOME,
  ABOUT,
  FOUNDER,
  FUNDING,
  GAIA_VISION,
  FOOTER_LINE,
  MALI_STATUS,
  UI: {
    navAria: 'Navegação da página',
    scrollHint: 'Desça para explorar',
    research: 'Pesquisa',
    companyTitle: 'Empresa',
    labels: {
      legalName: 'Razão social',
      tradeName: 'Nome fantasia',
      cnpj: 'CNPJ',
      founded: 'Início das atividades',
      address: 'Endereço',
      phone: 'Telefone',
      email: 'E-mail',
    },
    plansTitle: 'Planos, sem letra miúda',
    maliHeadline: ['Mali', 'Thai', '— aprender tailandês, do zero, em português.'],
    maliCardTitle: 'สวัสดี',
    maliCardBody:
      '“Sawasdee” — o primeiro dos 60 módulos. Fonética escrita para quem fala português, sem depender de transliteração confusa.',
    maliCardFooter: 'Lições curtas, lousa caligráfica e conversa por voz com a Mali.',
    ctaBadge: 'Lançamento Oficial: 1º Semestre de 2026',
    ctaHeading: 'Pronto para transformar',
    ctaHeadingTail: 'seu negócio?',
    ctaParagraph:
      'Junte-se a nós na jornada de empoderamento do trabalho autônomo através da tecnologia acessível.',
    ctaButton: 'Conheça o Negócio de Bolso',
    footerLegalAria: 'Links legais',
    privacyLabel: 'Privacidade',
    termsLabel: 'Termos de Uso',
    founderPhotoAlt: 'Francisco Oliveira, fundador da Gaia Works',
    ndbLogoAlt: 'Logotipo horizontal do Negócio de Bolso',
    languageAria: 'Idioma do site',
    languagePt: 'Português',
    languageEn: 'English',
    skipToContent: 'Ir para o conteúdo',
  },
};

export type Dict = typeof pt;
