import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './Header.css';

const Header = () => {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen);
    return () => document.body.classList.remove('no-scroll');
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header container">
      <a href="#top" className="logo" onClick={closeMenu}>
        <span className="logo-icon">❉</span> Positivus
      </a>

      <button
        type="button"
        className={`burger ${menuOpen ? 'is-open' : ''}`}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((v) => !v)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`nav-menu ${menuOpen ? 'is-open' : ''}`}>
        <a href="#about" onClick={closeMenu}>{t.header.about}</a>
        <a href="#services" onClick={closeMenu}>{t.header.services}</a>
        <a href="#use-cases" onClick={closeMenu}>{t.header.useCases}</a>
        <a href="#pricing" onClick={closeMenu}>{t.header.pricing}</a>
        <a href="#blog" onClick={closeMenu}>{t.header.blog}</a>
        <div className="nav-actions">
          <a href="#quote" className="btn-outline" onClick={closeMenu}>{t.header.requestQuote}</a>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="lang-select"
            aria-label="Language"
          >
            <option value="en">EN</option>
            <option value="ru">RU</option>
            <option value="uz">UZ</option>
          </select>
        </div>
      </nav>
    </header>
  );
};

export default Header;
