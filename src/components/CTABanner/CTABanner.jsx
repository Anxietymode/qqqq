import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './CTABanner.css';

const CTABanner = () => {
  const { t } = useLanguage();

  return (
    <section className="cta-section container">
      <div className="cta-box">
        <div className="cta-content">
          <h3>{t.cta.title}</h3>
          <p>{t.cta.desc}</p>
          <button className="btn-primary">{t.cta.btn}</button>
        </div>
        <div className="cta-illustration">
          <div className="star-shape"></div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
