import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const RTL_LOCALES = new Set([
  'ar',
  'he',
  'fa',
  'ur',
  'dv',
  'ha',
  'khw',
  'ks',
  'ps',
  'yi',
  'ug',
  'ku',
  'sd',
  'syr',
]);

export function isRtl(locale: string | undefined): boolean {
  return locale !== undefined && RTL_LOCALES.has(locale);
}
