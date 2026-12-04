import React from 'react';
import { useContent, useLocale } from './useContent';
import { pathForLocale, setLocaleCookie } from './locale';
import type { Locale } from './locale';

const OPTIONS: { value: Locale; labelKey: 'languagePt' | 'languageEn'; short: string }[] = [
  { value: 'pt', labelKey: 'languagePt', short: 'PT' },
  { value: 'en', labelKey: 'languageEn', short: 'EN' },
];

export const LanguageSwitcher: React.FC<{ className?: string }> = ({ className }) => {
  const { UI } = useContent();
  const locale = useLocale();

  const change = (next: Locale) => {
    setLocaleCookie(next);
    const target = pathForLocale(next, window.location.pathname);
    window.location.assign(target);
  };

  return (
    <div
      role="group"
      aria-label={UI.languageAria}
      className={'inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 ' + (className ?? '')}
    >
      {OPTIONS.map((option) => {
        const active = locale === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => change(option.value)}
            aria-current={active ? 'true' : undefined}
            aria-label={UI[option.labelKey]}
            className={
              active
                ? 'rounded-full bg-blue-600/80 px-3 py-1 text-xs font-semibold text-white'
                : 'rounded-full px-3 py-1 text-xs font-semibold text-gray-400 transition-colors hover:text-white'
            }
          >
            <span aria-hidden="true">{option.short}</span>
          </button>
        );
      })}
    </div>
  );
};
