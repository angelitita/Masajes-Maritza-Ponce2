
import React, { useRef } from 'react';
import type { FaqItem } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';


const faqData: FaqItem[] = [
  {
    question: '¿Por qué solicitamos depósito?',
    answer: 'El depósito nos ayuda a reducir las ausencias no notificadas (no-shows) y a garantizar la seguridad, exclusividad y discreción tanto para nuestras terapeutas como para nuestros clientes. Confirma el compromiso mutuo para la sesión.'
  },
  {
    question: '¿Es lo mismo que un masaje erótico?',
    answer: 'No. Nuestras sesiones son estrictamente terapéuticas y están orientadas al bienestar físico y emocional. Fomentamos el tacto consciente y la relajación profunda. No se permite ni se ofrece contacto sexual de ningún tipo.'
  },
  {
    question: '¿Qué incluye la sesión?',
    answer: 'Cada sesión incluye una breve evaluación previa para entender tus necesidades, técnicas de respiración para iniciar la relajación, el masaje personalizado y un cierre con recomendaciones para prolongar el estado de bienestar.'
  },
  {
    question: '¿Dónde están ubicados?',
    answer: 'Nos encontramos en una ubicación discreta en Metepec. La dirección exacta y todos los detalles se comparten únicamente después de haber confirmado la reserva con el depósito requerido.'
  }
];

const Faq: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });
  return (
    <section id="faq" className="py-20 sm:py-32 bg-[#0a0a0a]">
      <div 
        ref={ref}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl scroll-animate ${isVisible ? 'scroll-animate-visible' : ''}`}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Preguntas Frecuentes</h2>
          <div className="w-24 h-1 bg-[#c9a85b] mx-auto"></div>
        </div>
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <details key={index} className="bg-[#1a1a1a] p-6 rounded-lg border border-gray-800 group" name="faq-accordion">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <h3 className="text-lg font-medium text-white">{item.question}</h3>
                <span className="text-[#c9a85b] transform transition-transform duration-300 group-open:rotate-45">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                </span>
              </summary>
              <p className="text-gray-400 mt-4 leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
