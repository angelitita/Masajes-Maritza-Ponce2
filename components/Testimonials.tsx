
import React, { useRef } from 'react';
import type { Testimonial } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const testimonials: Testimonial[] = [
  {
    quote: 'Sesión transformadora. Ambiente muy profesional y discreto. Maritza es una excelente terapeuta.',
    author: 'Cliente satisfecho',
  },
  {
    quote: 'La mejor experiencia de masaje que he tenido. Salí completamente renovado y sin estrés. Lo recomiendo 100%.',
    author: 'J. Carlos M.',
  },
  {
    quote: 'Atención al detalle y un enfoque muy respetuoso. El lugar es impecable y te sientes seguro desde el primer momento.',
    author: 'Anónimo',
  },
];

const Testimonials: React.FC = () => {
    const ref = useRef<HTMLDivElement | null>(null);
    const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });
  return (
    <section id="testimonios" className="py-20 sm:py-32 bg-[#0a0a0a]">
      <div 
        ref={ref}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 scroll-animate ${isVisible ? 'scroll-animate-visible' : ''}`}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Testimonios</h2>
          <div className="w-24 h-1 bg-[#c9a85b] mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-[#141414] p-8 rounded-lg border border-gray-800 flex flex-col items-center text-center">
                <svg className="w-12 h-12 text-[#b71c1c] mb-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M6 2a.5.5 0 00-.47.332L3.58 6.5H2a.5.5 0 00-.5.5v4a.5.5 0 00.5.5h.58l-1.47 4.168A.5.5 0 001.5 16h3a.5.5 0 00.47-.332L6.42 11.5h1.08l-1.47 4.168A.5.5 0 006.5 16h3a.5.5 0 00.47-.332L11.42 11.5H12a.5.5 0 00.5-.5v-4a.5.5 0 00-.5-.5h-.58l1.47-4.168A.5.5 0 0012.5 2h-3a.5.5 0 00-.47.332L7.58 6.5H6.5V2.5a.5.5 0 00-.5-.5z" clipRule="evenodd"></path></svg>
                <p className="text-gray-300 italic mb-6 flex-grow">"{testimonial.quote}"</p>
                <p className="font-bold text-[#c9a85b]">— {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
