export type Locale = 'pt' | 'en';

export const LOCALE_COOKIE = 'gaia_locale';
export const PT_PREFIX = '/pt';
export const LOCALE_MAX_AGE = 60 * 60 * 24 * 365;

/** A raiz é EN; `/pt` e `/pt/...` são PT-BR. */
export function localeFromPath(pathname: string): Locale {
  if (pathname === PT_PREFIX || pathname.startsWith(PT_PREFIX + '/')) return 'pt';
  return 'en';
}

export function htmlLang(locale: Locale): string {
  return locale === 'pt' ? 'pt-BR' : 'en';
}

/** Destino do seletor: alterna entre a home EN e a home PT. */
export function pathForLocale(locale: Locale): string {
  return locale === 'pt' ? '/pt/' : '/';
}

export function readLocaleCookie(cookieHeader?: string): Locale | null {
  const raw = cookieHeader ?? (typeof document !== 'undefined' ? document.cookie : '');
  const match = raw.match(new RegExp('(?:^|;\\s*)' + LOCALE_COOKIE + '=(pt|en)'));
  return match ? (match[1] as Locale) : null;
}

/**
 * Prioridade: caminho explícito (/pt) > cookie > idioma do navegador.
 * Sem preferência conhecida, o padrão é EN (crawlers e fora do Brasil).
 */
export function detectLocale(pathname: string): Locale {
  if (pathname === PT_PREFIX || pathname.startsWith(PT_PREFIX + '/')) return 'pt';
  const cookie = readLocaleCookie();
  if (cookie) return cookie;
  const nav =
    typeof navigator !== 'undefined'
      ? navigator.languages?.[0] ?? navigator.language ?? ''
      : '';
  return /^pt/i.test(nav) ? 'pt' : 'en';
}

export function setLocaleCookie(locale: Locale): void {
  if (typeof document === 'undefined') return;
  document.cookie = LOCALE_COOKIE + '=' + locale + ';path=/;max-age=' + LOCALE_MAX_AGE + ';samesite=lax';
}
