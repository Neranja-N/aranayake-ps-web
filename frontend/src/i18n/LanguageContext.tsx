import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Language, LocalizedText } from '../types';
import { uiTranslations, type TranslationKey } from './uiTranslations';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKey) => string;
  pick: (obj: LocalizedText) => string;
  pickNewsField: (si: string, en?: string | null, ta?: string | null) => string;
}

const STORAGE_KEY = 'aps_portal_lang';

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'si' || saved === 'en' || saved === 'ta') {
        return saved;
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }
    return 'si';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore
    }
  }, [lang]);

  const setLang = (next: Language) => {
    setLangState(next);
  };

  const t = (key: TranslationKey): string => {
    return uiTranslations[key][lang] || uiTranslations[key].si;
  };

  const pick = (obj: LocalizedText): string => {
    return obj[lang] || obj.si;
  };

  const pickNewsField = (si: string, en?: string | null, ta?: string | null): string => {
    if (lang === 'en' && en && en.trim()) return en;
    if (lang === 'ta' && ta && ta.trim()) return ta;
    return si;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, pick, pickNewsField }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
