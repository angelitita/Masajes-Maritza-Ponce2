
import React, { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Philosophy: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  return (
    <section id="filosofia" className="py-20 sm:py-32 bg-[#0a0a0a]">
      <div 
        ref={ref}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl scroll-animate ${isVisible ? 'scroll-animate-visible' : ''}`}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Nuestra Filosofía</h2>
        <div className="w-24 h-1 bg-[#c9a85b] mx-auto mb-8"></div>
        <p className="text-lg text-gray-300 leading-relaxed">
          En Masajes Maritza Ponce entendemos el tantra como una práctica de bienestar y conciencia corporal. 
          Nuestras sesiones priorizan la respiración, la presencia y la sanación emocional, 
          siempre desde el respeto y el consentimiento.
        </p>
      </div>
    </section>
  );
};

export default Philosophy;
