'use client';

import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';

const FloatingButtons = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show "Scroll to Top" only after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* 1. WHATSAPP BUTTON (Bottom Left) 
        - Always visible 
        - Uses official brand color (Green)
        - Pulses slightly to catch attention
      */}
      <a
        href="https://wa.me/923097325208"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="
          fixed bottom-6 left-6 z-50
          flex items-center justify-center
          w-12 h-12 sm:w-14 sm:h-14
          bg-[#25d366] text-white
          rounded-full shadow-lg shadow-green-500/30
          transition-all duration-300 ease-out
          hover:scale-110 hover:-translate-y-1 hover:shadow-green-500/50
          focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
        "
      >
        <FaWhatsapp className="w-6 h-6 sm:w-8 sm:h-8" />
      </a>

      {/* 2. SCROLL TO TOP BUTTON (Bottom Right)
        - Only visible on scroll
        - Uses your site's Primary Color
      */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`
          fixed bottom-6 right-6 z-50
          flex items-center justify-center
          w-10 h-10 sm:w-12 sm:h-12
          bg-primary text-primary-foreground
          rounded-full shadow-lg shadow-primary/20 border border-primary/10
          transition-all duration-300 ease-in-out
          hover:bg-primary/90 hover:scale-110 hover:-translate-y-1
          focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
          ${isVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-10 pointer-events-none'
          }
        `}
      >
        <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.5} />
      </button>
    </>
  );
};

export default FloatingButtons;