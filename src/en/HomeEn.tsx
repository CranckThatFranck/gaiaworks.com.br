import React from 'react';
import { motion } from 'framer-motion';
import { ParticlesBackground } from '../components/ui/ParticlesBackground';
import { GlowingButton } from '../components/ui/GlowingButton';
import { GlassCard } from '../components/ui/GlassCard';
import { LanguageSwitcher } from '../i18n/LanguageSwitcher';
import { enSite } from '../content/en';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: 'easeOut' },
} as const;

const Section: React.FC<{ id: string; heading: string; children: React.ReactNode; className?: string }> = ({
  id,
  heading,
  children,
  className = '',
}) => (
  <section id={id} className={`relative py-24 md:py-28 px-4 md:px-8 max-w-5xl mx-auto scroll-mt-24 ${className}`}>
    <motion.div {...fadeUp}>
      <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-8 text-balance">{heading}</h2>
      {children}
    </motion.div>
  </section>
);

export const HomeEn: React.FC = () => {
  const t = enSite;

  return (
    <div className="min-h-screen bg-void text-platinum font-sans bg-[#05050A] selection:bg-blue-500/30 selection:text-blue-200">
      <ParticlesBackground />

      <main className="relative z-10 w-full overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 md:px-8">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#05050A] pointer-events-none z-10" />
          <div className="relative z-20 flex flex-col items-center max-w-5xl mx-auto mt-20 md:mt-0 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8"
            >
              <div className="w-36 h-36 md:w-36 md:h-36 relative shrink-0">
                <div className="absolute inset-0 bg-blue-600 rounded-full blur-[100px] opacity-20" />
                <picture>
                  <source srcSet="/brand/gaia-icon.webp" type="image/webp" />
                  <img
                    src="/brand/gaia-icon.png"
                    alt={t.hero.brandAlt}
                    width={224}
                    height={224}
                    className="w-full h-full object-contain drop-shadow-2xl relative z-10"
                  />
                </picture>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-white mb-5 md:mb-0">
                <span className="text-gradient">Gaia Works</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: 'easeOut' }}
              className="max-w-3xl"
            >
              <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-6 text-balance">
                {t.hero.title}
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed font-light text-left md:text-center">
                {t.hero.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>

              <nav aria-label={t.ui.navAria} className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                <GlowingButton href={t.hero.ctaPrimary.href} className="text-sm px-6 py-3">
                  {t.hero.ctaPrimary.label}
                </GlowingButton>
                <a
                  href={t.hero.ctaSecondary.href}
                  className="inline-flex items-center justify-center rounded-full border border-blue-500/40 bg-blue-500/10 px-6 py-3 text-sm font-semibold text-blue-200 transition-colors hover:border-blue-400/60 hover:bg-blue-500/20 hover:text-white"
                >
                  {t.hero.ctaSecondary.label}
                </a>
              </nav>
            </motion.div>
          </div>
        </section>

        {/* What we do */}
        <Section id="about" heading={t.about.heading}>
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed font-light max-w-4xl">
            {t.about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Section>

        {/* Founding team */}
        <Section id="founding-team" heading={t.team.heading}>
          <GlassCard className="p-6 md:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 md:gap-8">
              <img
                src="/equipe/francisco-oliveira.jpg"
                alt="Francisco Oliveira"
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
                className="h-24 w-24 shrink-0 rounded-2xl object-cover ring-1 ring-white/10"
              />
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white">{t.team.name}</h3>
                <p className="text-blue-300 text-sm md:text-base mt-1">{t.team.role}</p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-gray-300 leading-relaxed font-light">
              {t.team.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <h4 className="text-white font-semibold mt-8 mb-3">{t.team.backgroundTitle}</h4>
            <ul className="space-y-2 text-gray-300 font-light">
              {t.team.background.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="text-blue-400">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm text-gray-400">
              {t.team.contactLabel}:{' '}
              <a className="text-blue-300 underline hover:text-blue-200" href={'mailto:' + t.team.contactEmail}>
                {t.team.contactEmail}
              </a>
            </p>

            <p className="mt-6 text-sm italic text-gray-500 leading-relaxed">{t.team.closing}</p>
          </GlassCard>
        </Section>

        {/* Products */}
        <Section id="products" heading={t.products.heading}>
          <div className="space-y-6">
            {t.products.items.map((item) => (
              <GlassCard key={item.id} className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-bold text-white">
                  {item.name}
                  <span className="text-gray-400 font-normal"> — {item.tagline}</span>
                </h3>
                <div className="mt-4 space-y-4 text-gray-300 leading-relaxed font-light">
                  {item.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                {'status' in item && item.status ? (
                  <p className="mt-4 text-sm text-purple-300">Status: {item.status}</p>
                ) : null}
                {'href' in item && item.href ? (
                  <p className="mt-4 text-sm">
                    <a
                      className="text-blue-300 underline hover:text-blue-200"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.linkLabel} — {item.href}
                    </a>
                  </p>
                ) : null}
              </GlassCard>
            ))}
          </div>
        </Section>

        {/* Funding */}
        <Section id="funding" heading={t.funding.heading}>
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed font-light max-w-4xl">
            {t.funding.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" heading={t.contact.heading}>
          <p className="text-gray-300 text-lg leading-relaxed font-light max-w-3xl">
            {t.contact.paragraph}{' '}
            <a className="text-blue-300 underline hover:text-blue-200" href={'mailto:' + t.contact.email}>
              {t.contact.email}
            </a>
          </p>
        </Section>

        {/* Company */}
        <Section id="company" heading={t.company.heading}>
          <dl className="grid gap-x-10 gap-y-4 md:grid-cols-[max-content_1fr] text-gray-300">
            {t.company.items.map((row) => (
              <React.Fragment key={row.label}>
                <dt className="text-gray-500 text-sm uppercase tracking-wider md:text-right md:pt-1">{row.label}</dt>
                <dd className="mb-2 md:mb-0">{row.value}</dd>
              </React.Fragment>
            ))}
            <dt className="text-gray-500 text-sm uppercase tracking-wider md:text-right md:pt-1">{t.company.phoneLabel}</dt>
            <dd>
              <a className="text-blue-300 underline hover:text-blue-200" href={'tel:' + t.company.phoneHref}>
                {t.company.phone}
              </a>
            </dd>
            <dt className="text-gray-500 text-sm uppercase tracking-wider md:text-right md:pt-1">{t.company.emailLabel}</dt>
            <dd>
              <a className="text-blue-300 underline hover:text-blue-200" href={'mailto:' + t.company.email}>
                {t.company.email}
              </a>
            </dd>
          </dl>
        </Section>
      </main>

      <footer className="relative z-10 py-10 border-t border-white/5 bg-[#0a0f1a]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-gray-500 text-sm tracking-wider text-center md:text-left">
            <p>{t.footer.line}</p>
            <p className="mt-1">
              <a className="hover:text-gray-300 transition-colors" href={'mailto:' + t.footer.email}>
                {t.footer.email}
              </a>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <nav aria-label={t.ui.footerLegalAria} className="flex items-center gap-6">
              <a href={t.footer.termsHref} className="text-gray-400 hover:text-white text-sm transition-colors tracking-wide">
                {t.ui.terms}
              </a>
              <a href={t.footer.privacyHref} className="text-gray-400 hover:text-white text-sm transition-colors tracking-wide">
                {t.ui.privacy}
              </a>
            </nav>
            <LanguageSwitcher ariaLabel={t.ui.languageAria} />
          </div>
        </div>
      </footer>
    </div>
  );
};
