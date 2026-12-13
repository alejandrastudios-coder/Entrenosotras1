/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, LanguageOption, LANGUAGES } from './types';
import { translations, TranslationDictionary } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (keyPath: string, replacements?: Record<string, string | number>) => string;
  translateCategory: (categoryName: string) => string;
  currentOption: LanguageOption;
  availableLanguages: LanguageOption[];
  dict: TranslationDictionary;
}

const STORAGE_KEY = 'entre_nosotras_language';
const DEFAULT_LANGUAGE: Language = 'en';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && (saved === 'en' || saved === 'es' || saved === 'hi' || saved === 'it' || saved === 'pt' || saved === 'fr')) {
        return saved as Language;
      }
    } catch {
      // Ignore localStorage errors
    }
    return DEFAULT_LANGUAGE;
  });

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem(STORAGE_KEY, newLang);
      document.documentElement.lang = newLang;
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    try {
      document.documentElement.lang = language;
    } catch {
      // Ignore
    }
  }, [language]);

  const dict = translations[language] || translations.en;

  // Safe nested translation lookup
  const t = (keyPath: string, replacements?: Record<string, string | number>): string => {
    const keys = keyPath.split('.');
    let result: any = dict;

    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = result[k];
      } else {
        // Fallback to English
        let fallbackResult: any = translations.en;
        for (const fk of keys) {
          if (fallbackResult && typeof fallbackResult === 'object' && fk in fallbackResult) {
            fallbackResult = fallbackResult[fk];
          } else {
            fallbackResult = undefined;
            break;
          }
        }
        result = fallbackResult;
        break;
      }
    }

    if (typeof result !== 'string') {
      return keyPath;
    }

    if (replacements) {
      return Object.entries(replacements).reduce((acc, [repKey, repVal]) => {
        return acc.replace(new RegExp(`\\{${repKey}\\}`, 'g'), String(repVal));
      }, result);
    }

    return result;
  };

  const translateCategory = (categoryName: string): string => {
    if (!categoryName) return '';
    const localizedMap = dict.categories || translations.en.categories;
    if (localizedMap && localizedMap[categoryName]) {
      return localizedMap[categoryName];
    }
    return categoryName;
  };

  const currentOption = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        translateCategory,
        currentOption,
        availableLanguages: LANGUAGES,
        dict,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
