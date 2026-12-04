import type { ReactNode } from 'react';
import { LocaleContext } from './LocaleContext';
import type { Locale } from './locale';

export const LocaleProvider = ({ locale, children }: { locale: Locale; children: ReactNode }) => (
  <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
);
