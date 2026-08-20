import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { heroImage } from '../../mock/data';
import './Hero.css';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="hero container">
      <div className="hero-content">
        <h1>{t.hero.title}</h1>
        <p>{t.hero.desc}</p>
        <button className="btn-primary">{t.hero.btn}</button>
      </div>
      <div className="hero-image">
        <img src={heroImage} alt="Hero illustration" />
      </div>
    </section>
  );
};

export default Hero;
