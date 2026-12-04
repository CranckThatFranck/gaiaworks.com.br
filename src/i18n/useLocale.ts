import { useContext } from 'react';
import { LocaleContext } from './LocaleContext';
import type { Locale } from './locale';

export const useLocale = (): Locale => useContext(LocaleContext);
