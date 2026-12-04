import { ParticlesBackground } from './components/ui/ParticlesBackground';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { FoundingTeamSection } from './components/sections/FoundingTeamSection';
import { MasterpieceSection } from './components/sections/MasterpieceSection';
import { MaliThaiSection } from './components/sections/MaliThaiSection';
import { CompanySection } from './components/sections/CompanySection';
import { CTASection } from './components/sections/CTASection';
import { useContent } from './i18n/useContent';
import { LocaleProvider } from './i18n/LocaleProvider';
import { LanguageSwitcher } from './i18n/LanguageSwitcher';
import { HomeEn } from './en/HomeEn';
import type { Locale } from './i18n/locale';

function FooterPt() {
  const { GAIA, LEGAL, FOOTER_LINE, UI } = useContent();
  return (
    <footer className="relative z-10 py-10 border-t border-white/5 bg-[#0a0f1a]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-gray-500 text-sm tracking-wider text-center md:text-left">
          <p>{FOOTER_LINE}</p>
          <p className="mt-1">
            <a className="hover:text-gray-300 transition-colors" href={'tel:' + GAIA.phoneHref}>{GAIA.phone}</a>
            <span aria-hidden="true"> · </span>
            <a className="hover:text-gray-300 transition-colors" href={'mailto:' + GAIA.contactEmail}>{GAIA.contactEmail}</a>
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <nav aria-label={UI.footerLegalAria} className="flex items-center gap-6">
            <a
              href={LEGAL.privacyPath}
              className="text-gray-400 hover:text-white text-sm transition-colors tracking-wide"
            >
              {UI.privacyLabel}
            </a>
            <a
              href={LEGAL.termsPath}
              className="text-gray-400 hover:text-white text-sm transition-colors tracking-wide"
            >
              {UI.termsLabel}
            </a>
          </nav>
          <LanguageSwitcher ariaLabel={UI.languageAria} />
        </div>
      </div>
    </footer>
  );
}

function HomePt() {
  return (
    <div className="min-h-screen bg-void text-platinum font-sans bg-[#05050A] selection:bg-blue-500/30 selection:text-blue-200">
      <ParticlesBackground />

      <main className="relative z-10 w-full overflow-hidden">
        <HeroSection />
        <AboutSection />
        <FoundingTeamSection />
        <MasterpieceSection />
        <MaliThaiSection />
        <CompanySection />
        <CTASection />
      </main>

      <FooterPt />
    </div>
  );
}

function App({ locale = 'en' }: { locale?: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      {locale === 'pt' ? <HomePt /> : <HomeEn />}
    </LocaleProvider>
  );
}

export default App;
