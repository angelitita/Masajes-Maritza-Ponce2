
import React, { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Policies: React.FC = () => {
    const ref = useRef<HTMLDivElement | null>(null);
    const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });
  return (
    <section id="politicas" className="py-20 sm:py-32 bg-[#0a0a0a]">
      <div 
        ref={ref}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl scroll-animate ${isVisible ? 'scroll-animate-visible' : ''}`}
      >
        <div className="grid md:grid-cols-2 gap-12">
            <div>
                <h3 className="text-2xl font-bold text-white mb-4">Política de Reservas y Depósito</h3>
                <div className="w-16 h-0.5 bg-[#b71c1c] mb-6"></div>
                <p className="text-gray-300 leading-relaxed">
                    Para confirmar su reserva se solicita un depósito. Una vez confirmado el depósito, le compartiremos la ubicación exacta y fotos de las terapeutas. Si necesita más información, consulte la sección de Preguntas Frecuentes o contáctenos directamente.
                </p>
                <p className="text-gray-400 text-sm mt-4">
                    Este proceso garantiza la máxima discreción y seguridad para todos nuestros clientes.
                </p>
            </div>
             <div>
                <h3 className="text-2xl font-bold text-white mb-4">Política de Privacidad</h3>
                <div className="w-16 h-0.5 bg-[#b71c1c] mb-6"></div>
                <p className="text-gray-300 leading-relaxed">
                    Su privacidad es de suma importancia. La información personal y de contacto que nos proporciona se utiliza exclusivamente para gestionar su reserva y comunicarnos con usted. No compartimos sus datos con terceros bajo ninguna circunstancia.
                </p>
                 <p className="text-gray-400 text-sm mt-4">
                    Para cualquier solicitud relacionada con sus datos, por favor contáctenos por WhatsApp.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Policies;
