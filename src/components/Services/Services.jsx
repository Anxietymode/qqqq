import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { servicesData } from '../../mock/data';
import './Services.css';

const Services = () => {
  const { t } = useLanguage();

  return (
    <section className="services-section container">
      <div className="section-title">
        <h2>{t.services.title}</h2>
        <p>{t.services.desc}</p>
      </div>
      
      <div className="services-grid">
        {t.services.items.map((service, index) => (
          <div key={index} className={`service-card bg-${servicesData[index].bg}`}>
            <div className="service-content">
              <h3>
                <span className={`highlight-${servicesData[index].bg}`}>{service.title1}</span><br/>
                <span className={`highlight-${servicesData[index].bg}`}>{service.title2}</span>
              </h3>
              <a href="#learn-more" className={`learn-more ${servicesData[index].linkColor}`}>
                <span className="icon-arrow">↗</span> {t.services.learnMore}
              </a>
            </div>
            <div className="service-image-placeholder">
               {servicesData[index].img && <img src={servicesData[index].img} alt={service.title1} />}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
