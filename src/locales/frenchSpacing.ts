/**
 * Typographie française : espace insécable avant « : » et « % ».
 * Les textes de fr.ts s'écrivent donc avec des espaces normales.
 */
export function frenchSpacing<T>(value: T): T {
  if (typeof value === 'string') return value.replace(/ (?=[:%])/g, '\u00a0') as T;
  if (Array.isArray(value)) return value.map(frenchSpacing) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, frenchSpacing(entry)])) as T;
  }
  return value;
}
