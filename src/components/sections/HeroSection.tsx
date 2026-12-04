import React from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../../i18n/useContent';
import { GlowingButton } from '../ui/GlowingButton';

export const HeroSection: React.FC = () => {
  const { HOME, UI } = useContent();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 md:px-8">
      {/* Subtle overlay gradient to ensure text contrast over particles */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#05050A] pointer-events-none z-10" />
      
      <div className="relative z-20 flex flex-col items-center max-w-5xl mx-auto mt-20 md:mt-0 text-center">
        
        {/* Main Logo & Title */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8"
        >
          <div className="w-40 h-40 md:w-36 md:h-36 relative group shrink-0">
            <div className="absolute inset-0 bg-blue-600 rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
            <picture>
              <source srcSet="/brand/gaia-icon.webp" type="image/webp" />
              <img
                src="/brand/gaia-icon.png"
                alt="Gaia Works"
                width={224}
                height={224}
                className="w-full h-full object-contain drop-shadow-2xl relative z-10"
              />
            </picture>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6 md:mb-0">
            <span className="text-gradient">Gaia Works</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400 font-semibold mb-4">{HOME.eyebrow}</p>
          <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-6 text-balance">
            {HOME.headline}
          </h2>
          <div className="space-y-4 text-gray-300 leading-relaxed font-light text-left md:text-center">
            {HOME.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <nav aria-label={UI.navAria} className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {HOME.links.map((link, index) =>
              index === 0 ? (
                <GlowingButton key={link.href} href={link.href} className="text-sm px-6 py-3">
                  {link.label}
                </GlowingButton>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center justify-center rounded-full border border-blue-500/40 bg-blue-500/10 px-6 py-3 text-sm font-semibold text-blue-200 transition-colors hover:border-blue-400/60 hover:bg-blue-500/20 hover:text-white"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="pointer-events-none absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden flex-col items-center z-20 [@media(min-height:1000px)]:flex"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-2">{UI.scrollHint}</span>
        <div className="w-px h-16 bg-gradient-to-b from-blue-500/50 to-transparent" />
      </motion.div>
    </section>
  );
};
