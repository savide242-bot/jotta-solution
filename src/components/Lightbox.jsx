import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Tag } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';

export default function Lightbox() {
  const { lightboxData, closeLightbox, setLightboxIndex, nextLightboxImage, prevLightboxImage } = useProjects();
  const { isOpen, images, currentIndex, title, category } = lightboxData;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextLightboxImage();
      if (e.key === 'ArrowLeft') prevLightboxImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeLightbox, nextLightboxImage, prevLightboxImage]);

  if (!isOpen || !images || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md transition-opacity animate-in fade-in">
      
      {/* Top Header */}
      <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between text-white">
        <div className="flex flex-col pr-4">
          {category && (
            <span className="text-[11px] uppercase tracking-wider text-brand-cyan-400 font-bold">
              {category}
            </span>
          )}
          {title && (
            <h3 className="text-sm sm:text-base font-bold text-slate-100 line-clamp-1">
              {title}
            </h3>
          )}
        </div>

        <button
          onClick={closeLightbox}
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition focus:outline-none shrink-0"
          aria-label="Fechar visualização"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={prevLightboxImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/60 hover:bg-brand-cyan-500 text-white hover:text-brand-navy-950 transition shadow-2xl focus:outline-none"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextLightboxImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/60 hover:bg-brand-cyan-500 text-white hover:text-brand-navy-950 transition shadow-2xl focus:outline-none"
            aria-label="Próxima foto"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Main Image Container */}
      <div className="relative max-w-5xl max-h-[75vh] w-full p-4 flex items-center justify-center">
        <img
          src={currentImage}
          alt={title || "Fotografia do projeto"}
          className="max-h-[72vh] max-w-full object-contain rounded-xl shadow-2xl border border-white/10 filter contrast-105"
        />
      </div>

      {/* Bottom Thumbnails & Image Count */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex flex-col items-center gap-3">
        {images.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto max-w-xl p-2 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setLightboxIndex(idx)}
                className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                  currentIndex === idx
                    ? 'border-brand-cyan-400 scale-105 ring-2 ring-brand-cyan-300'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="Miniatura" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="text-white text-xs bg-black/70 px-4 py-1.5 rounded-full border border-white/15">
          <span>Foto {currentIndex + 1} de {images.length}</span>
        </div>
      </div>

    </div>
  );
}
