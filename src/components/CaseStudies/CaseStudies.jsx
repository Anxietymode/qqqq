import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './CaseStudies.css';

const CaseStudies = () => {
  const { t } = useLanguage();

  return (
    <section className="case-studies-section container">
      <div className="section-title">
        <h2>{t.cases.title}</h2>
        <p>{t.cases.desc}</p>
      </div>
      <div className="case-studies-card">
        {t.cases.items.map((item, index) => (
          <React.Fragment key={index}>
            <div className="case-item">
              <p>{item}</p>
              <a href="#case" className="case-link">{t.cases.learnMore} <span className="green-arrow">↗</span></a>
            </div>
            {index < t.cases.items.length - 1 && <div className="case-divider"></div>}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
