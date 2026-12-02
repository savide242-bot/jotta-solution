import React, { useRef, useState } from 'react';

export default function BlueprintSpotlight({
  children,
  className = '',
  dark = false
}) {
  const containerRef = useRef(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  const spotlightBg = dark
    ? `radial-gradient(520px circle at ${coords.x}% ${coords.y}%, rgba(34, 211, 238, 0.12), transparent 60%)`
    : `radial-gradient(520px circle at ${coords.x}% ${coords.y}%, rgba(6, 182, 212, 0.09), transparent 60%)`;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group/spot relative overflow-hidden ${className}`}
    >
      {/* Dynamic Cursor-Following Architectural Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: coords.active ? 1 : 0,
          background: spotlightBg
        }}
      />

      {/* Precision Top Architectural Laser Hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-cyan-500/80 to-transparent scale-x-0 group-hover/spot:scale-x-100 transition-transform duration-500 origin-center"
      />

      {/* Precision Corner Crosshair Brackets that lock on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t-2 border-l-2 border-brand-cyan-500 opacity-0 -translate-x-1 -translate-y-1 group-hover/spot:opacity-100 group-hover/spot:translate-x-0 group-hover/spot:translate-y-0 transition-all duration-300"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t-2 border-r-2 border-brand-cyan-500 opacity-0 translate-x-1 -translate-y-1 group-hover/spot:opacity-100 group-hover/spot:translate-x-0 group-hover/spot:translate-y-0 transition-all duration-300"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b-2 border-l-2 border-brand-cyan-500 opacity-0 -translate-x-1 translate-y-1 group-hover/spot:opacity-100 group-hover/spot:translate-x-0 group-hover/spot:translate-y-0 transition-all duration-300"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b-2 border-r-2 border-brand-cyan-500 opacity-0 translate-x-1 translate-y-1 group-hover/spot:opacity-100 group-hover/spot:translate-x-0 group-hover/spot:translate-y-0 transition-all duration-300"
      />

      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
