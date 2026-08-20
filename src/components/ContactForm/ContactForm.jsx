import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Mask from "../../assets/Mask group (3).png";
import './ContactForm.css';

const ContactForm = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    type: 'sayHi',
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="contact-section container">
      <div className="section-title">
        <h2>{t.contact.title}</h2>
        <p>{t.contact.desc}</p>
      </div>

      <div className="contact-wrapper">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="radio-group">
            <label className="radio-label">
              <input 
                type="radio" 
                name="type" 
                value="sayHi" 
                checked={formData.type === 'sayHi'} 
                onChange={handleChange} 
              />
              <span className="custom-radio"></span>
              {t.contact.sayHi}
            </label>
            <label className="radio-label">
              <input 
                type="radio" 
                name="type" 
                value="getQuote" 
                checked={formData.type === 'getQuote'} 
                onChange={handleChange} 
              />
              <span className="custom-radio"></span>
              {t.contact.getQuote}
            </label>
          </div>

          <div className="input-group">
            <label htmlFor="name">{t.contact.name}</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              placeholder={t.contact.name}
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">{t.contact.email}</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              placeholder={t.contact.email}
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="input-group">
            <label htmlFor="message">{t.contact.message}</label>
            <textarea 
              id="message" 
              name="message" 
              placeholder={t.contact.message}
              rows="6" 
              value={formData.message} 
              onChange={handleChange} 
              required 
            ></textarea>
          </div>

          <button type="submit" className="btn-submit">{t.contact.send}</button>
        </form>
        <div className="contact-illustration">
        </div>
        <img src={Mask} alt="" />
      </div>
    </section>
  );
};

export default ContactForm;
