import React, { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const About: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  return (
    <section id="sobre-maritza" className="py-20 sm:py-32 bg-black">
      <div 
        ref={ref}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 scroll-animate ${isVisible ? 'scroll-animate-visible' : ''}`}
      >
        <div className="flex flex-wrap-reverse items-center -mx-4">
          <div className="w-full lg:w-1/2 px-4 mt-10 lg:mt-0">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Sobre Maritza Ponce</h2>
            <div className="w-24 h-1 bg-[#c9a85b] mb-8"></div>
            <p className="text-lg text-gray-300 leading-relaxed mb-4">
              Maritza Ponce — Terapeuta especializada con años de experiencia en masajes terapéuticos y de relajación.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Mi enfoque es siempre profesional, garantizando una atención personalizada en un ambiente seguro, de confianza y 100% desinfectado para tu total tranquilidad.
            </p>
          </div>
          <div className="w-full lg:w-1/2 px-4">
            <div className="relative max-w-sm mx-auto">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-full h-full border-4 border-[#c9a85b] rounded-full"></div>
                <img
                  src="/assets/masaje3.jpg"
                  alt="Retrato profesional y discreto de Maritza Ponce"
                  className="rounded-full shadow-2xl relative z-10 w-full"
                  loading="lazy"
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;