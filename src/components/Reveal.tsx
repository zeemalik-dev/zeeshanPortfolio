'use client';

import { useEffect, useRef } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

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
    reset?: boolean;
  };
};

export default function Reveal({
  children,
  width = '100%',
  className = "",
  options
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Check if screen width is 1024px or larger
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  useEffect(() => {
    // If we are NOT on desktop, do not initialize animations.
    // This prevents the elements from being hidden (opacity: 0) on mobile.
    if (!isDesktop) return;

    async function animate() {
      if (ref.current) {
        const ScrollReveal = (await import('scrollreveal')).default;

        ScrollReveal().reveal(ref.current, {
          reset: true, // Animations repeat on scroll up/down
          distance: '40px',
          duration: 1000,
          origin: 'bottom',
          opacity: 0,
          scale: 1,
          easing: 'cubic-bezier(0.5, 0, 0, 1)',
          viewFactor: 0.2,
          // IMPORTANT: ScrollReveal has a built-in 'mobile' option, 
          // but managing it via React state is often cleaner for conditional rendering.
          mobile: false,
          ...options,
        });
      }
    }

    animate();
  }, [options, isDesktop]);

  return (
    <div ref={ref} style={{ width }} className={className}>
      {children}
    </div>
  );
}