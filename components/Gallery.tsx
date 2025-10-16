import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { GalleryImage } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const images: GalleryImage[] = [
  { id: 1, src: '/assets/masaje4.jpg', alt: 'Persona acostada de espaldas sobre camilla de masaje, toalla blanca y ambiente cálido', caption: 'deja volar tu imaginación' },
  { id: 2, src: '/assets/masaje5.jpg', alt: 'Detalle de terapeuta realizando masaje en espalda', caption: 'Tacto Terapéutico' },
  { id: 3, src: '/assets/masaje6.jpg', alt: 'Ambiente de spa con iluminación cálida y velas', caption: 'activa tus sentidos' },
  { id: 4, src: '/assets/masaje7.jpg', alt: 'Hombre recibiendo masaje relajante', caption: 'Bienestar Masculino' },
  { id: 5, src: '/assets/masaje8.jpg', alt: 'Exfoliación de espalda en sesión de spa', caption: 'Piel Renovada' },
  { id: 6, src: '/assets/masaje9.jpg', alt: 'Pies de hombre para pedicura spa', caption: 'el cielo en la tierra' },
];

const Lightbox: React.FC<{
    images: GalleryImage[];
    currentIndex: number | null;
    onClose: () => void;
    onPrev: () => void;
    onNext: () => void;
}> = ({ images, currentIndex, onClose, onPrev, onNext }) => {
    
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') onPrev();
            if (e.key === 'ArrowRight') onNext();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose, onPrev, onNext]);

    if (currentIndex === null) return null;

    const image = images[currentIndex];

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-80 z-[100] flex items-center justify-center p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-caption"
        >
            <div className="relative max-w-4xl max-h-full" onClick={e => e.stopPropagation()}>
                <img src={image.src} alt={image.alt} className="max-w-full max-h-[85vh] object-contain" />
                <p id="lightbox-caption" className="text-white text-center mt-2">{image.caption}</p>
            </div>
            
            <button onClick={onClose} className="absolute top-4 right-4 text-white p-2 bg-black/50 rounded-full hover:bg-white/20" aria-label="Cerrar galería">
                <CloseIcon />
            </button>
            <button onClick={onPrev} className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 bg-black/50 rounded-full hover:bg-white/20" aria-label="Imagen anterior">
                <ChevronLeftIcon />
            </button>
            <button onClick={onNext} className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 bg-black/50 rounded-full hover:bg-white/20" aria-label="Siguiente imagen">
                <ChevronRightIcon />
            </button>
        </div>
    );
};

const Gallery: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  
  const showNext = useCallback(() => {
    setLightboxIndex(prev => prev === null ? null : (prev + 1) % images.length);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex(prev => prev === null ? null : (prev - 1 + images.length) % images.length);
  }, []);
  
  const ref = useRef<HTMLDivElement | null>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  return (
    <section id="galeria" className="py-20 sm:py-32 bg-black">
      <div 
        ref={ref}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 scroll-animate ${isVisible ? 'scroll-animate-visible' : ''}`}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Galería</h2>
          <div className="w-24 h-1 bg-[#c9a85b] mx-auto"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div key={image.id} className="relative overflow-hidden rounded-lg cursor-pointer group" onClick={() => openLightbox(index)}>
              <img src={image.src} alt={image.alt} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300" loading="lazy" />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-bold">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Lightbox images={images} currentIndex={lightboxIndex} onClose={closeLightbox} onPrev={showPrev} onNext={showNext} />
    </section>
  );
};

export default Gallery;