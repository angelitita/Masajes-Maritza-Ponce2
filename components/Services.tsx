import React, { useRef } from 'react';
import type { Service } from '../types';
import { WHATSAPP_BASE_URL } from '../constants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

const services: Service[] = [
  {
    name: 'Masaje relajante',
    duration: '40 min',
    description: 'Diseñado para reducir tensión y estrés.',
  },
  {
    name: 'Exfoliación de espalda + masaje',
    duration: '40 min',
    description: 'Piel renovada y relajación inmediata.',
  },
  {
    name: 'Spa para caballeros',
    duration: '60 min',
    description: 'Cuidado y confort para tus pies.',
  },
  {
    name: 'Masaje tántrico en lencería (opcional)',
    duration: '40 min',
    description: 'Sesión sensorial y relajación profunda (servicio ofrecido con respeto y control de límites).',
  },
  {
    name: 'Masaje Topless',
    duration: '40 min',
    description: 'Una experiencia sensorial única donde la libertad y el arte del tacto se encuentran. Diseñado para una conexión más allá de lo convencional.',
  },
  {
    name: 'Masaje Nudx',
    duration: '40 min',
    description: 'La máxima expresión de confianza y entrega. Un viaje sensorial que despierta cada rincón de tu ser en un ambiente de profundo respeto y conexión.',
  },
];

const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  return (
      <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-8 flex flex-col h-full text-center transform transition-all duration-300 hover:border-[#c9a85b] hover:scale-105">
        <h3 className="text-2xl font-bold text-white mb-2">{service.name}</h3>
        <p className="text-[#c9a85b] mb-4 font-medium">{service.duration}</p>
        <p className="text-gray-400 mb-6 flex-grow">{service.description}</p>
        <a
          href={WHATSAPP_BASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto bg-transparent border-2 border-[#c9a85b] text-[#c9a85b] font-bold py-2 px-6 rounded-full hover:bg-[#c9a85b] hover:text-black transition-colors duration-300"
        >
          Consultar
        </a>
      </div>
  );
};


const Services: React.FC = () => {
    const ref = useRef<HTMLDivElement | null>(null);
    const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });
  return (
    <section id="servicios" className="py-20 sm:py-32 bg-black">
      <div 
        ref={ref}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 scroll-animate ${isVisible ? 'scroll-animate-visible' : ''}`}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Servicios</h2>
          <div className="w-24 h-1 bg-[#c9a85b] mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index}/>
          ))}
        </div>
        <div className="text-center mt-16 text-base space-y-2">
            <p className="text-[#c9a85b] flex items-center justify-center">
                Precios desde 1500 consultar por 
                <WhatsAppIcon className="w-5 h-5 mx-1.5" />
                WhatsApp.
            </p>
            <p className="text-gray-400 text-sm">
                Depósito requerido para confirmar.
            </p>
        </div>
      </div>
    </section>
  );
};

export default Services;