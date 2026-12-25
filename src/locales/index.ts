import { createContext, useContext } from 'react';
import { en } from './en';
import { fr, type Locale } from './fr';

export type Lang = 'fr' | 'en';
export const locales: Record<Lang, Locale> = { fr, en };

export const LocaleContext = createContext<Locale>(fr);
/** Les textes de la langue affichée. */
export const useText = () => useContext(LocaleContext);
export type { Locale, TechnicalField, Unit, View } from './fr';
