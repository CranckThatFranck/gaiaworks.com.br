import React from 'react';
import { useLocale } from './useLocale';
import { pathForLocale, setLocaleCookie } from './locale';
import type { Locale } from './locale';

const OPTIONS: { value: Locale; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'pt', label: 'Português (Brasil)' },
];

export const LanguageSwitcher: React.FC<{ ariaLabel: string }> = ({ ariaLabel }) => {
  const locale = useLocale();

  const change = (next: Locale) => {
    setLocaleCookie(next);
    window.location.assign(pathForLocale(next));
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1"
    >
      {OPTIONS.map((option) => {
        const active = locale === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => change(option.value)}
            aria-current={active ? 'true' : undefined}
            aria-label={option.label}
            className={
              active
                ? 'rounded-full bg-blue-600/80 px-3 py-1 text-xs font-semibold text-white'
                : 'rounded-full px-3 py-1 text-xs font-semibold text-gray-400 transition-colors hover:text-white'
            }
          >
            <span aria-hidden="true">{option.value === 'en' ? 'EN' : 'PT'}</span>
          </button>
        );
      })}
    </div>
  );
};
