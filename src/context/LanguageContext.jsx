import React, { createContext, useContext, useState } from 'react';
import en from '../language/en.json';
import ru from '../language/ru.json';
import uz from '../language/uz.json';

const translations = { en, ru, uz };

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en');

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
