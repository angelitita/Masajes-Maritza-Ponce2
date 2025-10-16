import React, { useState, useRef } from 'react';
import { WHATSAPP_BASE_URL, WHATSAPP_PHONE_NUMBER } from '../constants';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';


const Booking: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    service: 'Masaje relajante',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // The form data helps the user organize their thoughts, 
    // but the short link handles the actual message.
    window.open(WHATSAPP_BASE_URL, '_blank');
  };
  
  const ref = useRef<HTMLDivElement | null>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  return (
    <section id="reserva" className="py-20 sm:py-32 bg-black">
      <div 
        ref={ref}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl scroll-animate ${isVisible ? 'scroll-animate-visible' : ''}`}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Reserva / Contacto</h2>
          <div className="w-24 h-1 bg-[#c9a85b] mx-auto"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">Completa el formulario para pre-llenar un mensaje de WhatsApp, o contáctanos directamente.</p>
        </div>

        <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-lg border border-gray-800">
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Nombre</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full bg-[#0a0a0a] border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-[#c9a85b]"/>
                    </div>
                    <div>
                        <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-2">Fecha preferida</label>
                        <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required className="w-full bg-[#0a0a0a] border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-[#c9a85b]"/>
                    </div>
                </div>
                <div className="mb-6">
                    <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">Servicio de interés</label>
                    <select id="service" name="service" value={formData.service} onChange={handleChange} className="w-full bg-[#0a0a0a] border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-[#c9a85b]">
                        <option>Masaje relajante</option>
                        <option>Exfoliación de espalda + masaje</option>
                        <option>Spa para caballeros</option>
                        <option>Masaje tántrico en lencería</option>
                        <option>Masaje Topless</option>
                        <option>Masaje Nudx</option>
                    </select>
                </div>
                <div className="mb-6">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Mensaje (Opcional)</label>
                    <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} className="w-full bg-[#0a0a0a] border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-[#c9a85b]"></textarea>
                </div>
                <div className="text-center">
                    <button type="submit" className="w-full sm:w-auto bg-[#c9a85b] text-black font-bold py-3 px-12 rounded-full text-lg hover:bg-white transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#c9a85b]/50">
                        Enviar por WhatsApp
                    </button>
                </div>
            </form>
            <div className="text-center mt-8">
                <p className="text-gray-400 mb-2">O contáctanos directamente:</p>
                <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-lg text-[#c9a85b] hover:text-white transition-colors">
                    <WhatsAppIcon className="w-6 h-6 mr-2"/>
                    <span>{`+${WHATSAPP_PHONE_NUMBER}`}</span>
                </a>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Booking;