import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../ui/GlassCard';
import { GlowingButton } from '../ui/GlowingButton';
import { Sparkles, Mic, Languages, Clock } from 'lucide-react';
import { MALI_THAI } from '../../content/site';
import { MALI_STATUS } from '../../content/institucional';

const pillIcons = [
  <Languages key="lang" className="w-4 h-4" />,
  <Sparkles key="spark" className="w-4 h-4" />,
  <Mic key="mic" className="w-4 h-4" />,
];

export const MaliThaiSection: React.FC = () => {
  return (
    <section className="relative py-28 md:py-32 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Glow roxo/rosa: identidade separada da do Negócio de Bolso */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-purple-700 rounded-full blur-[160px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-rose-600 rounded-full blur-[160px] opacity-[0.07] pointer-events-none" />

      <div className="relative z-10 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs tracking-[0.25em] uppercase mb-8 font-semibold backdrop-blur-md">
            <Clock className="w-4 h-4" />
            <span>{MALI_THAI.eyebrow}</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-balance">
            <span className="text-white">Mali</span>{' '}
            <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
              Thai
            </span>{' '}
            <span className="text-white">— aprender tailandês, do zero, em português.</span>
          </h2>

          <p className="text-gray-400 leading-relaxed mb-8 max-w-xl">{MALI_THAI.description}</p>

          <ul className="flex flex-wrap gap-3 mb-10">
            {MALI_THAI.pills.map((pill, idx) => (
              <li
                key={pill}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] text-sm text-gray-300"
              >
                <span className="text-purple-300">{pillIcons[idx]}</span>
                {pill}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-4">
            <GlowingButton href={MALI_THAI.cta.href} target="_blank" rel="noopener noreferrer">
              <span className="px-2">{MALI_THAI.cta.label}</span>
            </GlowingButton>
            <span className="text-xs uppercase tracking-[0.25em] text-gray-500">
              {MALI_THAI.badge}
            </span>
          </div>
          <p className="text-sm text-gray-400 mt-4">{MALI_STATUS}</p>

          <p className="mt-8 text-xs uppercase tracking-[0.35em] text-gray-500">
            {MALI_THAI.microcopy}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <GlassCard className="p-10 border-purple-500/15 bg-gradient-to-br from-purple-900/10 to-transparent text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/10 border border-purple-500/20">
              <Languages className="h-8 w-8 text-purple-300" />
            </div>
            <p className="text-2xl font-semibold text-white mb-3">
              สวัสดี
            </p>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              “Sawasdee” — o primeiro dos 60 módulos. Fonética escrita para quem fala português,
              sem depender de transliteração confusa.
            </p>
            <div className="h-px w-16 mx-auto bg-gradient-to-r from-transparent via-purple-400/40 to-transparent mb-6" />
            <p className="text-xs text-gray-500 tracking-wider">
              Lições curtas, lousa caligráfica e conversa por voz com a Mali.
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};
