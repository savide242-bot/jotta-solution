import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Maximize2, Play } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';

/**
 * Slow, digestible, infinite horizontal reel for works within a Branch.
 * - Matches the uniform Cream architectural palette.
 * - Shows FULL title and FULL description below every photo.
 * - Preserves native vertical & horizontal touch scrolling (`touch-action: pan-x pan-y`)
 *   so mobile users NEVER get stuck when scrolling up or down over the reel.
 */
export default function BranchWorksReel({ works = [], branchName = '' }) {
  const { openLightbox } = useProjects();
  const trackRef = useRef(null);
  const floatScrollRef = useRef(0);
  const pauseUntilRef = useRef(0);
  const isHoveringRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const dragMovedRef = useRef(false);

  const [pausedByInteraction, setPausedByInteraction] = useState(false);

  const slides = works.flatMap((work) =>
    (work.photos || []).map((photo) => ({
      src: photo.src,
      label: photo.label,
      workTitle: work.title,
      workDescription: photo.caption || work.description,
      projectId: work.projectId
    }))
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el || slides.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    floatScrollRef.current = el.scrollLeft;
    let rafId = null;

    const tick = () => {
      const now = Date.now();
      const isPaused =
        isHoveringRef.current ||
        isTouchingRef.current ||
        isDraggingRef.current ||
        now < pauseUntilRef.current;

      if (!isPaused && el.scrollWidth > el.clientWidth) {
        const halfWidth = el.scrollWidth / 2;
        floatScrollRef.current += 0.55;

        if (floatScrollRef.current >= halfWidth) {
          floatScrollRef.current -= halfWidth;
        }
        el.scrollLeft = floatScrollRef.current;
      } else {
        floatScrollRef.current = el.scrollLeft;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [slides.length]);

  if (slides.length === 0) return null;

  const markUserInteraction = (durationMs = 4500) => {
    pauseUntilRef.current = Date.now() + durationMs;
    setPausedByInteraction(true);
  };

  const handleManualScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;

    if (el.scrollLeft >= halfWidth) {
      el.scrollLeft -= halfWidth;
      floatScrollRef.current = el.scrollLeft;
    }
  };

  // Mouse-only click-and-drag (touch devices use native smooth scrolling without interference)
  const handleMouseDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.pageX;
    dragStartScrollRef.current = el.scrollLeft;
    markUserInteraction(5000);
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.pageX - dragStartXRef.current;
    if (Math.abs(dx) > 5) {
      dragMovedRef.current = true;
    }
    el.scrollLeft = dragStartScrollRef.current - dx;
    floatScrollRef.current = el.scrollLeft;
  };

  const stopDragging = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      markUserInteraction(4500);
    }
  };

  const resumeNow = () => {
    isHoveringRef.current = false;
    isTouchingRef.current = false;
    pauseUntilRef.current = 0;
    setPausedByInteraction(false);
  };

  const allPhotoSrcs = slides.map((s) => s.src);

  return (
    <div className="mt-8 pt-6 border-t border-brand-cream-border space-y-4">
      {/* Compact Single-Line Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700">
          Trabalhos Realizados nesta Área
        </p>
        <div className="flex items-center gap-3 text-[11px] text-slate-600">
          <span>Arraste ou deslize com o dedo • Clique na imagem para ampliar</span>
          {pausedByInteraction && (
            <button
              type="button"
              onClick={resumeNow}
              className="inline-flex items-center gap-1 text-brand-cyan-700 hover:text-brand-navy-950 font-semibold"
            >
              <Play className="w-3 h-3" />
              <span>Retomar</span>
            </button>
          )}
        </div>
      </div>

      {/* Infinite Slow Draggable / Swipeable Reel with Native Vertical Page Scroll Preserved */}
      <div
        ref={trackRef}
        onScroll={handleManualScroll}
        onMouseEnter={() => {
          isHoveringRef.current = true;
          setPausedByInteraction(true);
        }}
        onMouseLeave={() => {
          isHoveringRef.current = false;
          stopDragging();
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onTouchStart={() => {
          isTouchingRef.current = true;
          markUserInteraction(5000);
        }}
        onTouchEnd={() => {
          isTouchingRef.current = false;
          markUserInteraction(4500);
        }}
        onTouchCancel={() => {
          isTouchingRef.current = false;
        }}
        onWheel={() => markUserInteraction(4500)}
        style={{
          touchAction: 'pan-x pan-y',
          WebkitOverflowScrolling: 'touch'
        }}
        className="no-scrollbar flex items-stretch gap-5 overflow-x-auto cursor-grab active:cursor-grabbing md:select-none pb-2"
        aria-label={`Galeria de trabalhos realizados em ${branchName}`}
      >
        {[...slides, ...slides].map((slide, idx) => {
          const originalIdx = idx % slides.length;
          return (
            <figure
              key={`${slide.src}-${idx}`}
              className="w-[290px] sm:w-[360px] shrink-0 bg-brand-cream border border-brand-cream-border overflow-hidden group/slide shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => {
                    if (!dragMovedRef.current) {
                      openLightbox(allPhotoSrcs, originalIdx, slide.workTitle, branchName);
                    }
                  }}
                  className="relative aspect-[4/3] bg-white overflow-hidden cursor-pointer border-b border-brand-cream-border"
                >
                  <img
                    src={slide.src}
                    alt={slide.label}
                    draggable={false}
                    className="w-full h-full object-cover group-hover/slide:scale-[1.04] transition-transform duration-500 ease-out pointer-events-none"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2.5 right-2.5 p-2 bg-brand-navy-950/85 text-white rounded-sm opacity-0 group-hover/slide:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* FULL Title & FULL Description */}
                <figcaption className="p-4 sm:p-5 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-cyan-700 leading-snug">
                    {slide.workTitle}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-brand-navy-950 leading-snug">
                    {slide.label}
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {slide.workDescription}
                  </p>
                </figcaption>
              </div>

              {slide.projectId && (
                <div className="px-4 sm:px-5 py-3 border-t border-brand-cream-border bg-brand-cream-deep/60">
                  <Link
                    to={`/projetos/${slide.projectId}`}
                    onClick={(e) => {
                      if (dragMovedRef.current) e.preventDefault();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy-950 hover:text-brand-cyan-700 transition-colors"
                  >
                    <span>Ver detalhes da obra</span>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-cyan-600" />
                  </Link>
                </div>
              )}
            </figure>
          );
        })}
      </div>
    </div>
  );
}
