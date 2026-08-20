import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './Header.css';

const Header = () => {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="header container">
      <div className="logo">
        <span className="logo-icon">❉</span> Positivus
      </div>
      <nav className="nav-menu">
        <a href="#about">{t.header.about}</a>
        <a href="#services">{t.header.services}</a>
        <a href="#use-cases">{t.header.useCases}</a>
        <a href="#pricing">{t.header.pricing}</a>
        <a href="#blog">{t.header.blog}</a>
        <a href="#quote" className="btn-outline">{t.header.requestQuote}</a>
        <select value={lang} onChange={(e) => setLang(e.target.value)} className="lang-select">
          <option value="en">EN</option>
          <option value="ru">RU</option>
          <option value="uz">UZ</option>
        </select>
      </nav>
    </header>
  );
};

export default Header;
