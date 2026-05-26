import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Language } from '../types/watch';
import { translations } from '../data/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['en'];
  formatPrice: (price: number) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('kronos-lang');
    return (saved === 'uk' || saved === 'en') ? saved : 'en';
  });

  useEffect(() => {
    localStorage.setItem('kronos-lang', language);
    // Update HTML lang attribute
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = translations[language];

  const formatPrice = (price: number) => {
    const formatted = price.toLocaleString(language === 'uk' ? 'uk-UA' : 'en-US');
    return language === 'uk' ? `${formatted} грн` : `${formatted} UAH`;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, formatPrice }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
