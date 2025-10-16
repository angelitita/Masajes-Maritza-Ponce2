import React from 'react';
import { WHATSAPP_BASE_URL } from '../constants';

const Hero: React.FC = () => {
  return (
    <section 
      id="hero" 
      className="relative h-screen flex items-center justify-center text-center bg-black text-white"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: "url('/assets/masaje1.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
      
      <div className="relative z-10 p-4 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-4 tracking-wide">
          Masajes Maritza Ponce — Spa para ella y él
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-8 font-light text-gray-200">
          Relájate. Renueva. Siéntete bien.
        </p>
        <a
          href={WHATSAPP_BASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#c9a85b] text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-white transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#c9a85b]/50"
          aria-label="Reservar ahora por WhatsApp"
        >
          Reservar ahora por WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Hero;