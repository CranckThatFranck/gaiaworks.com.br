import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { ContentContext, DICTS } from './context';
import type { Locale } from './locale';

export const ContentProvider = ({ locale, children }: { locale: Locale; children: ReactNode }) => {
  const value = useMemo(() => ({ locale, t: DICTS[locale] }), [locale]);
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};
