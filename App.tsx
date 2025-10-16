
import React from 'react';

import Header from './components/Header';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Benefits from './components/Benefits';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Faq from './components/Faq';
import Booking from './components/Booking';
import Policies from './components/Policies';
import Footer from './components/Footer';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import { DeveloperNotes } from './components/DeveloperNotes';

const App: React.FC = () => {
  return (
    <>
      {/* 
        =====================================================================
        == NOTAS PARA EL DESARROLLADOR / PROPIETARIO DEL SITIO WEB
        =====================================================================
        
        Este componente contiene notas importantes sobre el despliegue,
        mantenimiento y estrategia de negocio para "Masajes Maritza Ponce".
        No se renderiza en la página visible.
      */}
      <DeveloperNotes />
      
      <a href="#main-content" className="absolute left-[-9999px] top-auto z-[9999] h-px w-px overflow-hidden focus:left-auto focus:top-auto focus:h-auto focus:w-auto focus:bg-white focus:p-4 focus:text-black">
        Saltar al contenido principal
      </a>
      
      <Header />

      <main id="main-content" className="overflow-x-hidden">
        <Hero />
        <Philosophy />
        <Services />
        <Benefits />
        <About />
        <Testimonials />
        <Gallery />
        <Faq />
        <Booking />
        <Policies />
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
};

export default App;
