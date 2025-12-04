'use client';

import { useEffect, useRef } from 'react';

type RevealProps = {
  children: React.ReactNode;
  width?: 'fit-content' | '100%';
  className?: string;

  options?: {
    origin?: 'top' | 'bottom' | 'left' | 'right';
    distance?: string;
    duration?: number;
    delay?: number;
    interval?: number;
    scale?: number;
    viewFactor?: number;
  };
};

export default function Reveal({
  children,
  width = '100%',
  className = "",
  options
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function animate() {
      if (ref.current) {
        const ScrollReveal = (await import('scrollreveal')).default;

        ScrollReveal().reveal(ref.current, {
          reset: true,
          distance: '80px',
          duration: 1000,
          origin: 'bottom',
          opacity: 0,
          scale: 1,
          easing: 'cubic-bezier(0.5, 0, 0, 1)',
          viewFactor: 0.2,
          ...options,
        });
      }
    }

    animate();
  }, [options]);

  return (
    <div ref={ref} style={{ width }} className={className}>
      {children}
    </div>
  );
}