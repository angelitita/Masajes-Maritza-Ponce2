import React from 'react';
import { WHATSAPP_BASE_URL } from '../constants';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

const FloatingWhatsAppButton: React.FC = () => {
  return (
    <a
      href={WHATSAPP_BASE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 bg-[#c9a85b] w-14 h-14 rounded-full flex items-center justify-center shadow-lg transform transition-transform hover:scale-110 md:hidden"
      aria-label="Contactar por WhatsApp"
    >
      <WhatsAppIcon className="w-8 h-8 text-black" />
    </a>
  );
};

export default FloatingWhatsAppButton;