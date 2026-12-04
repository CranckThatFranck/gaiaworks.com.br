export type Locale = 'pt' | 'en';

export const LOCALE_COOKIE = 'gaia_locale';
export const EN_PREFIX = '/en';
export const LOCALE_MAX_AGE = 60 * 60 * 24 * 365;

/** `/en` e `/en/...` são inglês; todo o resto é PT-BR. */
export function localeFromPath(pathname: string): Locale {
  if (pathname === EN_PREFIX || pathname.startsWith(EN_PREFIX + '/')) return 'en';
  return 'pt';
}

export function htmlLang(locale: Locale): string {
  return locale === 'en' ? 'en' : 'pt-BR';
}

/** Caminho equivalente no outro idioma (usado pelo seletor). */
export function pathForLocale(locale: Locale, pathname: string): string {
  const current = localeFromPath(pathname);
  if (current === locale) return pathname;
  if (locale === 'en') return EN_PREFIX + (pathname === '/' ? '/' : pathname);
  return pathname.replace(new RegExp('^' + EN_PREFIX), '') || '/';
}

export function readLocaleCookie(cookieHeader?: string): Locale | null {
  const raw = cookieHeader ?? (typeof document !== 'undefined' ? document.cookie : '');
  const match = raw.match(new RegExp('(?:^|;\\s*)' + LOCALE_COOKIE + '=(pt|en)'));
  return match ? (match[1] as Locale) : null;
}

/**
 * Prioridade: caminho explícito (/en) > cookie > idioma do navegador.
 * Sem preferência conhecida, quem não fala português recebe EN.
 */
export function detectLocale(pathname: string): Locale {
  if (pathname === EN_PREFIX || pathname.startsWith(EN_PREFIX + '/')) return 'en';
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
