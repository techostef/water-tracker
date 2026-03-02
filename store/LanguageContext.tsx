import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { translations, Language, TranslationKeys } from './i18n';

const LANGUAGE_KEY = 'water_tracker_language';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => Promise<void>;
  t: (key: TranslationKeys) => string;
  tArr: (key: TranslationKeys) => string[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    AsyncStorage.getItem(LANGUAGE_KEY).then((stored) => {
      if (stored === 'en' || stored === 'id') {
        setLanguageState(stored);
      }
    });
  }, []);

  const setLanguage = async (lang: Language) => {
    await AsyncStorage.setItem(LANGUAGE_KEY, lang);
    setLanguageState(lang);
  };

  const t = (key: TranslationKeys): string => {
    const val = translations[language][key];
    if (Array.isArray(val)) return (val as string[]).join(', ');
    return val as string;
  };

  const tArr = (key: TranslationKeys): string[] => {
    const val = translations[language][key];
    if (Array.isArray(val)) return val as string[];
    return [val as string];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, tArr }}>
      {children}
    </LanguageContext.Provider>
  );
}
