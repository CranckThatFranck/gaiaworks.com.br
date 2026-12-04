import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../ui/GlassCard';
import { useContent } from '../../i18n/useContent';

export const FoundingTeamSection: React.FC = () => {
  const { FOUNDER, UI } = useContent();
  return (
    <section id="equipe-fundadora" className="relative py-24 md:py-32 px-4 md:px-8 max-w-6xl mx-auto scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400 font-semibold mb-4">{FOUNDER.eyebrow}</p>
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-10">{FOUNDER.title}</h2>

        <GlassCard className="p-6 md:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 md:gap-8">
            <img
              src="/equipe/francisco-oliveira.jpg"
              alt={UI.founderPhotoAlt}
              width={96}
              height={96}
              loading="lazy"
              decoding="async"
              className="h-24 w-24 shrink-0 rounded-2xl object-cover ring-1 ring-white/10"
            />
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">{FOUNDER.name}</h3>
              <p className="text-blue-300 text-sm md:text-base mt-1">{FOUNDER.role}</p>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-gray-300 leading-relaxed font-light">
            {FOUNDER.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <h4 className="text-white font-semibold mt-8 mb-3">{FOUNDER.formationTitle}</h4>
          <ul className="space-y-2 text-gray-300 font-light">
            {FOUNDER.formation.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="text-blue-400">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm text-gray-400">
            {FOUNDER.contacts.map((c, i) => (
              <React.Fragment key={c.href}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <a className="text-blue-300 underline hover:text-blue-200" href={c.href}>{c.label}</a>
              </React.Fragment>
            ))}
          </p>

          <p className="mt-6 text-sm italic text-gray-500 leading-relaxed">{FOUNDER.closing}</p>
        </GlassCard>
      </motion.div>
    </section>
  );
};
