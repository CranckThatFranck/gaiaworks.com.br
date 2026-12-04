import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../ui/GlassCard';
import { GlowingButton } from '../ui/GlowingButton';
import { Smartphone, CheckCircle2 } from 'lucide-react';
import { useContent } from '../../i18n/useContent';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export const MasterpieceSection: React.FC = () => {
  const { NDB, UI } = useContent();
  return (
    <section id="produtos" className="relative py-28 md:py-32 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden scroll-mt-24">
      {/* Glow da seção — azul Gaia sobre Obsidiana */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-blue-900 rounded-full blur-[170px] opacity-10 pointer-events-none" />

      {/* Cabeçalho */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <motion.div {...fadeUp} transition={{ duration: 0.8 }}>
          <p className="text-sm uppercase tracking-[0.3em] text-blue-400 font-semibold mb-6">
            {NDB.eyebrow}
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-6 text-balance">
            {NDB.headline}
          </h2>
          <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
            {NDB.subheadline}
          </p>
        </motion.div>
      </div>

      {/* Logo + screenshot principal */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="relative z-10 flex flex-col items-center gap-10 mb-20"
      >
        <img
          src={NDB.logoDark}
          alt={UI.ndbLogoAlt}
          className="h-10 md:h-12 w-auto"
          loading="eager"
        />

        <div className="relative rounded-3xl overflow-hidden border border-white/5 bg-[#09090B]/80 shadow-[0_0_80px_rgba(59,130,246,0.25)]">
          <img
            src={NDB.heroShot.src}
            alt={NDB.heroShot.alt}
            className="w-[280px] md:w-[320px] max-h-[560px] object-cover object-top"
            loading="eager"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#05050A] to-transparent pointer-events-none" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <GlowingButton href={NDB.ctas.primary.href} target="_blank" rel="noopener noreferrer">
            <span className="px-2">{NDB.ctas.primary.label}</span>
          </GlowingButton>
          <a
            href={NDB.ctas.secondary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-gray-200 hover:text-white hover:border-white/25 transition-colors text-sm font-medium"
          >
            <Smartphone className="w-4 h-4" />
            {NDB.ctas.secondary.label}
          </a>
        </div>
      </motion.div>

      {/* 6 diferenciais */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10 mb-20">
        {NDB.differentials.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (idx % 3) * 0.08 }}
          >
            <GlassCard className="h-full p-0 overflow-hidden border-white/5 bg-white/[0.03] hover:border-blue-500/25 transition-colors duration-500">
              <div className="h-40 overflow-hidden bg-[#09090B]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover object-top opacity-90 hover:opacity-100 transition-opacity duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Planos + prova do tema claro */}
      <div className="grid lg:grid-cols-12 gap-8 relative z-10">
        <motion.div {...fadeUp} transition={{ duration: 0.8 }} className="lg:col-span-7">
          <GlassCard className="h-full border border-blue-500/20 bg-gradient-to-br from-blue-900/10 to-transparent p-8">
            <h3 className="text-2xl font-bold text-white mb-6">{UI.plansTitle}</h3>
            <div className="space-y-4">
              {NDB.plans.map((plan) => (
                <div
                  key={plan.name}
                  className="flex items-start gap-4 bg-white/5 p-4 rounded-xl border border-white/5"
                >
                  <CheckCircle2 className="text-emerald-400 w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">
                      {plan.name} <span className="text-gray-400 font-normal">({plan.price})</span>
                    </p>
                    <p className="text-gray-400 text-sm mt-1">{plan.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mt-6">{NDB.microcopy}</p>
          </GlassCard>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-5 grid grid-cols-2 gap-4"
        >
          {NDB.lightProof.map((shot) => (
            <div
              key={shot.src}
              className="rounded-2xl overflow-hidden border border-white/5 bg-[#F8F9FA]/5"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
