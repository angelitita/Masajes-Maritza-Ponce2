
import React from 'react';
import { navLinks } from '../constants';

const Footer: React.FC = () => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };
    
  return (
    <footer className="bg-black border-t border-gray-800 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
        <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Masajes Maritza Ponce</h3>
        <p className="mb-6">Metepec</p>
        <nav className="flex justify-center flex-wrap gap-x-6 gap-y-2 mb-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleLinkClick(e, link.href)}
              className="hover:text-[#c9a85b] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Masajes Maritza Ponce. Todos los derechos reservados.
        </p>
        <p className="text-xs text-gray-600 mt-4">
          La ubicación exacta y fotos de las terapeutas se comparten únicamente después de confirmar la reserva con un depósito previo.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
