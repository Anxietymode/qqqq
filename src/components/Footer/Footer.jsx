import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { copyrightYear } from '../../mock/data';
import './Footer.css';

const Footer = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribed:', email);
    setEmail('');
  };

  return (
    <footer className="footer-container container">
      <div className="footer-content">
        <div className="footer-top">
          <div className="footer-logo">❉ Positivus</div>
          <nav className="footer-nav">
            <a href="#about">{t.header.about}</a>
            <a href="#services">{t.header.services}</a>
            <a href="#use-cases">{t.header.useCases}</a>
            <a href="#pricing">{t.header.pricing}</a>
            <a href="#blog">{t.header.blog}</a>
          </nav>
          <div className="footer-socials">
            <a href="#ln" className="social-icon">in</a>
            <a href="#fb" className="social-icon">f</a>
            <a href="#tw" className="social-icon">x</a>
          </div>
        </div>

        <div className="footer-middle">
          <div className="footer-contact">
            <span className="contact-badge">Contact us:</span>
            <p>{t.footer.email}</p>
            <p>{t.footer.phone}</p>
            <p>{t.footer.address}</p>
          </div>

          <form className="newsletter-box" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder={t.footer.subscribe}
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
            <button type="submit">{t.footer.subscribe}</button>
          </form>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p>© {copyrightYear} Positivus. {t.footer.rights}</p>
          <a href="#privacy">{t.footer.privacy}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
