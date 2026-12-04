import React from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../../i18n/useContent';

export const AboutSection: React.FC = () => {
  const { ABOUT } = useContent();
  return (
    <section id="o-que-fazemos" className="relative py-24 md:py-32 px-4 md:px-8 max-w-6xl mx-auto scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="text-xs uppercase tracking-[0.3em] text-blue-400 font-semibold mb-4">{ABOUT.eyebrow}</p>
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-8 text-balance">{ABOUT.title}</h2>
        <div className="space-y-6 text-gray-300 text-lg leading-relaxed font-light max-w-4xl">
          {ABOUT.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
