import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './WorkingProcess.css';

const WorkingProcess = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="process-section container">
      <div className="section-title">
        <h2>{t.process.title}</h2>
        <p>{t.process.desc}</p>
      </div>

      <div className="accordion-list">
        {t.process.steps.map((step, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className={`accordion-item ${isOpen ? 'open' : ''}`}
            >
              <div className="accordion-header" onClick={() => toggleAccordion(index)}>
                <div className="accordion-title-wrap">
                  <span className="step-num">0{index + 1}</span>
                  <h3>{step.title}</h3>
                </div>
                <button className="toggle-btn">{isOpen ? '−' : '+'}</button>
              </div>
              {isOpen && (
                <div className="accordion-content">
                  <hr />
                  <p>{step.content}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WorkingProcess;
