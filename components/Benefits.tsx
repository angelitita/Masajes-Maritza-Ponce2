import React, { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const benefitsList = [
  'Relajación profunda',
  'Mejora de la circulación',
  'Reducción del estrés',
  'Ambiente íntimo y seguro',
  'Mejora del sueño',
  'Tacto consciente y profesional',
];

const Benefits: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  return (
    <section id="beneficios" className="py-20 sm:py-32 bg-[#0a0a0a]">
       <div 
        ref={ref}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 scroll-animate ${isVisible ? 'scroll-animate-visible' : ''}`}
      >
        <div className="flex flex-wrap items-center -mx-4">
          <div className="w-full lg:w-1/2 px-4 mb-10 lg:mb-0">
             <div className="relative">
                <img
                    src="/assets/masaje2.jpg"
                    alt="Ambiente de spa con iluminación cálida y velas"
                    className="rounded-lg shadow-2xl object-cover w-full h-full"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-black opacity-20 rounded-lg"></div>
             </div>
          </div>
          <div className="w-full lg:w-1/2 px-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Beneficios</h2>
            <div className="w-24 h-1 bg-[#c9a85b] mb-8"></div>
            <ul className="space-y-4">
              {benefitsList.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <svg className="w-6 h-6 text-[#c9a85b] mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-lg text-gray-300">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;