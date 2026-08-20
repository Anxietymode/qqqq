import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './LogosBar.css';

const LogosBar = () => {
  const { t } = useLanguage();

  return (
    <div className="logos-bar container">
      {t.logos.map((logo, idx) => (
        <div key={idx} className="logo-item">{logo}</div>
      ))}
    </div>
  );
};

export default LogosBar;
