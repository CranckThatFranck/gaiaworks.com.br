import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../ui/GlassCard';
import { GlowingButton } from '../ui/GlowingButton';
import { Sparkles, Mic, MapPin, Clock } from 'lucide-react';
import { MALI_THAI } from '../../content/site';

export const MaliThaiSection: React.FC = () => {
  const icons = [
    <Sparkles key="sparkles" className="text-purple-400 w-6 h-6" />,
    <Mic key="mic" className="text-blue-400 w-6 h-6" />,
    <MapPin key="map" className="text-green-400 w-6 h-6" />,
  ];

  return (
    <section className="relative py-32 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Glow próprio: roxo/rosa para diferenciar do azul do Negócio de Bolso */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-purple-700 rounded-full blur-[160px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-700 rounded-full blur-[150px] opacity-10 pointer-events-none" />

      <div className="relative z-10 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs tracking-[0.25em] uppercase mb-8 font-semibold backdrop-blur-md">
            <Clock className="w-4 h-4" />
            <span>{MALI_THAI.status}</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            <span className="text-white">Mali</span>{' '}
            <span className="text-gradient bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
              Thai
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-gray-300 font-light mb-6">
            {MALI_THAI.tagline}
          </p>
          <p className="text-gray-400 leading-relaxed mb-10 max-w-xl">
            {MALI_THAI.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <GlowingButton href={MALI_THAI.url} target="_blank" rel="noopener noreferrer">
              <span className="px-2">Conhecer o Mali Thai</span>
            </GlowingButton>
            <span className="text-sm text-gray-500 tracking-wide">
              Primeiro acesso em 2026 · assinatura Gaia Works
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="space-y-5"
        >
          {MALI_THAI.features.map((feature, idx) => (
            <GlassCard
              key={feature.title}
              className="p-6 border-white/5 bg-white/5 hover:border-purple-500/20 transition-colors duration-500"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-purple-500/10 shrink-0">{icons[idx]}</div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            </GlassCard>
          ))}

          <p className="text-xs text-gray-600 tracking-wider uppercase pt-2">
            Em desenvolvimento · Gaia Works
          </p>
        </motion.div>
      </div>
    </section>
  );
};
