import React from 'react';

// Importando componentes comuns
import Header from './components/common/Header';
import Footer from './components/common/Footer';

// Importando as seções da página
import Hero from './sections/Hero';
import About from './sections/About';
import AttendmentTypes from './sections/AttendmentTypes';
import Services from './sections/Services';
import Testimonials from './sections/Testimonials';
import FinalCTA from './sections/FinalCTA';

export default function App() {
  return (
    <div className="bg-gray-50 font-sans">
      <Header />
      <main>
        <Hero />
        <About />
        <AttendmentTypes />
        <Services />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
