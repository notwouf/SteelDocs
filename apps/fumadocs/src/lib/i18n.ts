import { defineI18n } from 'fumadocs-core/i18n';
import en from '@/content/i18n/en.json';
import de from '@/content/i18n/de.json';
import es from '@/content/i18n/es.json';

export const i18n = defineI18n({
  defaultLanguage: 'en',
  languages: ['en', 'de', 'es'],
  hideLocale: 'default-locale',
  parser: 'dir',
  fallbackLanguage: 'en',
});

export type Locale = 'en' | 'de' | 'es';

export const LOCALES: { code: Locale; label: string; flag: string }[] = [
  { code: 'en', label: en.langName ?? 'English', flag: en.langFlag ?? '🇺🇸' },
  { code: 'de', label: de.langName ?? 'Deutsch', flag: de.langFlag ?? '🇩🇪' },
  { code: 'es', label: es.langName ?? 'Español', flag: es.langFlag ?? '🇪🇸' },
];

const dictionaries: Record<Locale, typeof en> = { en, de: { ...en, ...de }, es: { ...en, ...es } };

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'de' || value === 'es';
}

export function getDictionary(locale: Locale = 'en') {
  return dictionaries[locale] ?? en;
}

export function getLocalizedPath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return normalized;
  if (normalized === '/') return `/${locale}`;
  return `/${locale}${normalized}`;
}

export function getLocaleFromPathname(pathname: string): Locale {
  const seg = pathname.split('/').filter(Boolean)[0];
  return isLocale(seg) ? seg : 'en';
}

export function stripLocaleFromPathname(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length > 0 && isLocale(parts[0]) && parts[0] !== 'en') {
    const rest = parts.slice(1).join('/');
    return rest ? `/${rest}` : '/';
  }
  return pathname || '/';
}
