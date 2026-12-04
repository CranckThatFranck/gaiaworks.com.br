import { useContext } from 'react';
import { ContentContext } from './context';
import type { Dict } from '../content/pt';
import type { Locale } from './locale';

/** Conteúdo do idioma ativo. */
export const useContent = (): Dict => useContext(ContentContext).t;

/** Idioma ativo (links, hreflang e seletor). */
export const useLocale = (): Locale => useContext(ContentContext).locale;
