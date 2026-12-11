import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Language } from '../data/portfolioData';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'portfolio-language';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'sr') {
        return saved;
      }
    } catch {
      // Ignore storage access restrictions
    }
    return 'sr';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access restrictions
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'sr'
        ? 'Darko Marčeta — Frontend Developer | GIS i softverska rješenja'
        : 'Darko Marčeta — Frontend Developer | GIS & Software Solutions';
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
