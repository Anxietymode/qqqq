import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import LogosBar from './components/LogosBar/LogosBar';
import Services from './components/Services/Services';
import CTABanner from './components/CTABanner/CTABanner';
import CaseStudies from './components/CaseStudies/CaseStudies';
import WorkingProcess from './components/WorkingProcess/WorkingProcess';
import Team from './components/Team/Team';
import Testimonials from './components/Testimonials/Testimonials';
import ContactForm from './components/ContactForm/ContactForm';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <LanguageProvider>
      <div className="app-wrapper" id="top">
        <Header />
        <main>
          <Hero />
          <LogosBar />
          <Services />
          <CTABanner />
          <CaseStudies />
          <WorkingProcess />
          <Team />
          <Testimonials />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
