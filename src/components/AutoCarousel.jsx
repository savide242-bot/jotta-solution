import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';

export default function AutoCarousel({ items, serviceTitle, category, autoScrollInterval = 3500 }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { openLightbox } = useProjects();
  const timerRef = useRef(null);

  const images = items.map(item => typeof item === 'string' ? item : item.image);

  // Auto-scroll effect
  useEffect(() => {
    if (isPaused || images.length <= 1) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, autoScrollInterval);

    return () => clearInterval(timerRef.current);
  }, [isPaused, images.length, autoScrollInterval]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleImageClick = (idx) => {
    openLightbox(images, idx, serviceTitle, category);
  };

  const currentItem = items[currentIndex];
  const currentCaption = typeof currentItem === 'object' ? currentItem.caption || currentItem.title : null;
  const currentBadge = typeof currentItem === 'object' ? currentItem.badge || currentItem.stage : null;

  return (
    <div
      className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 shadow-lg group select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main Image Screen */}
      <div
        className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden cursor-pointer"
        onClick={() => handleImageClick(currentIndex)}
      >
        <img
          src={images[currentIndex]}
          alt={`${serviceTitle} - Imagem ${currentIndex + 1}`}
          className="w-full h-full object-cover transition-all duration-700 ease-out filter contrast-105"
        />

        {/* Gradient shadow for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-black/30 pointer-events-none" />

        {/* Stage / Badge on Top Left */}
        {currentBadge && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-brand-navy-950/90 text-brand-cyan-400 border border-brand-cyan-500/40 text-xs font-bold px-3 py-1.5 rounded-md shadow-md backdrop-blur-sm">
              {currentBadge}
            </span>
          </div>
        )}

        {/* Zoom Button on Top Right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleImageClick(currentIndex);
          }}
          className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-black/60 hover:bg-brand-cyan-500 text-white hover:text-brand-navy-950 transition shadow"
          title="Ver imagem ampliada"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Caption on Bottom */}
        <div className="absolute bottom-4 left-4 right-4 z-10 text-white pointer-events-none pr-16">
          {currentCaption && (
            <p className="text-xs sm:text-sm font-medium text-slate-100 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg inline-block line-clamp-2 border border-white/10">
              {currentCaption}
            </p>
          )}
        </div>
      </div>

      {/* Manual Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/50 hover:bg-brand-cyan-500 text-white hover:text-brand-navy-950 transition shadow-lg opacity-80 group-hover:opacity-100 focus:outline-none"
            aria-label="Imagem anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/50 hover:bg-brand-cyan-500 text-white hover:text-brand-navy-950 transition shadow-lg opacity-80 group-hover:opacity-100 focus:outline-none"
            aria-label="Próxima imagem"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Indicator Dots at the bottom */}
      {images.length > 1 && (
        <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                currentIndex === idx
                  ? 'w-6 bg-brand-cyan-400'
                  : 'w-2 bg-white/40 hover:bg-white/80'
              }`}
              aria-label={`Ir para a imagem ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
