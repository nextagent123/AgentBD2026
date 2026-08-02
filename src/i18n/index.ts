import en from './locales/en.json';
import vi from './locales/vi.json';

export const locales = { en, vi } as const;
export type Locale = keyof typeof locales;
export type TranslationKeys = typeof en;

export function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return path;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return typeof current === 'string' ? current : path;
}
