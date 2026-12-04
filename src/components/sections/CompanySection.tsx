import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../ui/GlassCard';
import { useContent } from '../../i18n/useContent';

export const CompanySection: React.FC = () => {
  const { GAIA, FUNDING, GAIA_VISION, UI } = useContent();

  const rows = [
    { label: UI.labels.legalName, value: '50.643.283 JOAO FRANCISCO DE OLIVEIRA NETO' },
    { label: UI.labels.tradeName, value: GAIA.name },
    { label: UI.labels.cnpj, value: GAIA.cnpj },
    { label: UI.labels.founded, value: GAIA.founded },
    { label: UI.labels.address, value: GAIA.address },
  ];

  return (
    <section id="empresa" className="relative py-24 md:py-32 px-4 md:px-8 max-w-6xl mx-auto scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="space-y-16"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400 font-semibold mb-4">{FUNDING.eyebrow}</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-8 text-balance">{FUNDING.title}</h2>
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed font-light max-w-4xl">
            {FUNDING.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>

        <GlassCard className="p-6 md:p-10">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400 font-semibold mb-2">{UI.research}</p>
          <h3 className="text-2xl font-bold text-white mb-1">{GAIA_VISION.name}</h3>
          <p className="text-gray-400 text-sm mb-4">{GAIA_VISION.tagline}</p>
          <p className="text-gray-300 leading-relaxed font-light">{GAIA_VISION.description}</p>
        </GlassCard>

        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-8">{UI.companyTitle}</h2>
          <dl className="grid gap-x-10 gap-y-4 md:grid-cols-[max-content_1fr] text-gray-300">
            {rows.map((row) => (
              <React.Fragment key={row.label}>
                <dt className="text-gray-500 text-sm uppercase tracking-wider md:text-right md:pt-1">{row.label}</dt>
                <dd className="mb-2 md:mb-0">{row.value}</dd>
              </React.Fragment>
            ))}
            <dt className="text-gray-500 text-sm uppercase tracking-wider md:text-right md:pt-1">{UI.labels.phone}</dt>
            <dd>
              <a className="text-blue-300 underline hover:text-blue-200" href={'tel:' + GAIA.phoneHref}>{GAIA.phone}</a>
            </dd>
            <dt className="text-gray-500 text-sm uppercase tracking-wider md:text-right md:pt-1">{UI.labels.email}</dt>
            <dd>
              <a className="text-blue-300 underline hover:text-blue-200" href={'mailto:' + GAIA.contactEmail}>{GAIA.contactEmail}</a>
            </dd>
          </dl>
        </div>
      </motion.div>
    </section>
  );
};
