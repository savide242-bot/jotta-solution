import React, { useEffect, useRef, useState } from 'react';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  variant = 'slide' // 'slide' | 'curtain' | 'scale' | 'line'
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (variant === 'line') {
    return (
      <div
        ref={ref}
        style={{
          transitionDelay: `${delay}ms`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        className={`origin-left transition-all duration-900 ${
          visible ? 'line-draw-visible' : 'line-draw-hidden'
        } ${className}`}
      >
        {children}
      </div>
    );
  }

  if (variant === 'curtain') {
    return (
      <div
        ref={ref}
        style={{
          transitionDelay: `${delay}ms`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        className={`transition-all duration-1000 ${
          visible ? 'clip-curtain-visible' : 'clip-curtain-hidden'
        } ${className}`}
      >
        {children}
      </div>
    );
  }

  if (variant === 'scale') {
    return (
      <div
        ref={ref}
        style={{
          transitionDelay: `${delay}ms`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        className={`transition-all duration-700 ${
          visible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.96]'
        } ${className}`}
      >
        {children}
      </div>
    );
  }

  const hiddenTransform =
    direction === 'up'
      ? 'translate-y-7'
      : direction === 'left'
      ? '-translate-x-7'
      : direction === 'right'
      ? 'translate-x-7'
      : '';

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      className={`transition-all duration-800 ${
        visible
          ? 'opacity-100 translate-y-0 translate-x-0'
          : `opacity-0 ${hiddenTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
