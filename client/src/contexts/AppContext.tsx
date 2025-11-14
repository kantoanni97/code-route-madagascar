import { createContext, useContext, useState, ReactNode } from 'react';
import { Language, translations, TranslationKey } from '@/lib/translations';

type Mode = 'admin' | 'student';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  mode: Mode;
  setMode: (mode: Mode) => void;
  t: (key: TranslationKey) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');
  const [mode, setMode] = useState<Mode>('student');

  const t = (key: TranslationKey): string => {
    return translations[language][key];
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, mode, setMode, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
