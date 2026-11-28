import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Effects from './components/Effects';
import Pricing from './components/Pricing';
import Certification from './components/Certification';
import Consultation from './components/Consultation';
import Contact from './components/Contact';
import PrivacyPolicy from './components/PrivacyPolicy';
import ScrollToTop from './components/ScrollToTop';
import FAQ from './components/FAQ';
import Problem from './components/Problem';
import CookieConsent from './components/CookieConsent';
import Footer from './components/Footer';
import LeadMagnet from './components/LeadMagnet';

const App: React.FC = () => {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-800 selection:bg-orange-100 selection:text-orange-600 antialiased overflow-x-hidden">
      <Navbar />
      <main>
        <div id="hero" className="scroll-mt-20">
          <Hero />
        </div>
        <Problem />
        <div id="services" className="scroll-mt-20">
          <Services />
        </div>
        <div id="effects" className="scroll-mt-20">
          <Effects />
        </div>
        <div id="pricing" className="scroll-mt-20">
          <Pricing />
        </div>
        <div id="certification" className="scroll-mt-20">
          <Certification />
        </div>
        <LeadMagnet />
        <FAQ />
        <Consultation />
        <div id="contact" className="scroll-mt-20">
          <Contact />
        </div>
      </main>

      <Footer onOpenPrivacy={() => setIsPrivacyOpen(true)} />

      <PrivacyPolicy isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <ScrollToTop />
      <CookieConsent />
    </div>
  );
};

export default App;