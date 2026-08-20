import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './Testimonials.css';

const Testimonials = () => {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const reviews = t.testimonials.items;

  const nextSlide = () => setCurrent(current === reviews.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? reviews.length - 1 : current - 1);

  return (
    <section className="testimonials-section container">
      <div className="section-title">
        <h2>{t.testimonials.title}</h2>
        <p>{t.testimonials.desc}</p>
      </div>

      <div className="slider-container">
        <div className="slider-content">
           <div className="bubble">
             <p>"{reviews[current].text}"</p>
           </div>
           <div className="author-info">
             <h4>{reviews[current].author}</h4>
             <p>{reviews[current].role}</p>
           </div>
        </div>
        
        <div className="slider-controls">
          <button onClick={prevSlide} className="arrow">←</button>
          <div className="dots">
            {reviews.map((_, idx) => (
              <span key={idx} className={`dot ${idx === current ? 'active' : ''}`} onClick={() => setCurrent(idx)}></span>
            ))}
          </div>
          <button onClick={nextSlide} className="arrow">→</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
