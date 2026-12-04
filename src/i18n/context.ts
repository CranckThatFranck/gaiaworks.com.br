import { createContext } from 'react';
import { pt } from '../content/pt';
import type { Dict } from '../content/pt';
import { en } from '../content/en';
import type { Locale } from './locale';

export const DICTS: Record<Locale, Dict> = { pt, en };

export type ContentCtx = { locale: Locale; t: Dict };

export const ContentContext = createContext<ContentCtx>({ locale: 'pt', t: pt });
