/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'es' | 'hi' | 'it' | 'pt' | 'fr';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
  short: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', short: 'EN' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', short: 'ES' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', short: 'HI' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹', short: 'IT' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷', short: 'PT' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', short: 'FR' },
];
