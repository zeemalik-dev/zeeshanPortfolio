'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ExternalLink, Play, Apple, Loader2 } from 'lucide-react';
import { Button } from './ui/button';

interface ProjectProps {
  project: {
    title: string;
    description?: string;
    images: string[];
    tags?: string[];
    links?: {
      preview?: string;
      appStore?: string;
      playStore?: string;
      github?: string;
    };
  };
  priority?: boolean;
}

const PhoneCard = ({ project, priority = false }: ProjectProps) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Track which images have fully loaded
  const [loadedImages, setLoadedImages] = useState<boolean[]>(
    new Array(project.images.length).fill(false)
  );

  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isHovered) return;

    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(timer);
  }, [currentImage, isHovered, isVisible, project.images.length]);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
  };

  const handleImageLoad = (index: number) => {
    setLoadedImages((prev) => {
      const newState = [...prev];
      newState[index] = true;
      return newState;
    });
  };

  return (
    <div ref={cardRef} className="flex flex-col items-center group">

      {/* --- PHONE MOCKUP --- */}
      {/* SIZING UPDATE:
         Mobile: w-[260px] h-[540px] (Smaller to fit better)
         Desktop: sm:w-[300px] sm:h-[620px] 
      */}
      <div
        className="relative w-[260px] h-[540px] sm:w-[300px] sm:h-[620px] transition-transform duration-500 hover:-translate-y-2"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Frame (Bezel) */}
        {/* Added z-50 to frame to cover image edges */}
        <div className="absolute inset-0 rounded-[3rem] border-[12px] sm:border-[14px] border-gray-900 bg-transparent shadow-2xl shadow-black/40 z-50 pointer-events-none"></div>

        {/* Dynamic Island / Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[25px] w-[90px] sm:h-[28px] sm:w-[100px] bg-black rounded-b-2xl z-50 pointer-events-none"></div>

        {/* Screen Area */}
        {/* FIX: Added `rounded-[2.2rem]` to match the frame curve slightly inside.
           FIX: Added `overflow-hidden` and `z-10` to clip images strictly.
        */}
        <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden bg-gray-900 z-10">

          {project.images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentImage ? 'opacity-100 z-20' : 'opacity-0 z-10'
                }`}
              aria-hidden={index !== currentImage}
            >
              {/* LOADING SKELETON */}
              {!loadedImages[index] && (
                <div className="absolute inset-0 bg-gray-800 flex items-center justify-center animate-pulse">
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                </div>
              )}

              {/* THE IMAGE */}
              <Image
                src={img}
                alt={`${project.title} screenshot ${index + 1}`}
                fill
                className={`object-cover transition-opacity duration-500 ${loadedImages[index] ? 'opacity-100' : 'opacity-0'
                  }`}
                // Using exact sizes to prevent overflow visual bugs
                sizes="(max-width: 640px) 260px, 300px"
                priority={priority && index === 0}
                onLoad={() => handleImageLoad(index)}
              />
            </div>
          ))}

          {/* Controls Overlay */}
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between px-4 z-40">
            <button onClick={prevImage} className="p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-sm transition-all hover:scale-110 border border-white/10">
              <ChevronLeft size={24} />
            </button>
            <button onClick={nextImage} className="p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-sm transition-all hover:scale-110 border border-white/10">
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-1.5 z-40 pointer-events-none">
            {project.images.map((_, idx) => (
              <div key={idx} className={`h-1.5 rounded-full transition-all duration-500 shadow-sm ${idx === currentImage ? 'bg-white w-6' : 'bg-white/40 w-1.5'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* --- INFO --- */}
      <div className="mt-8 text-center max-w-[280px] sm:max-w-[320px] space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold text-foreground">{project.title}</h3>
        {project.description && <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>}

        <div className="flex justify-center flex-wrap gap-2 pt-2">
          {project.links?.preview && (
            <Button size="sm" className="rounded-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm h-8 sm:h-9" asChild>
              <a href={project.links.preview} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} /> Preview</a>
            </Button>
          )}
          {project.links?.playStore && (
            <Button size="sm" variant="outline" className="rounded-full gap-2 border-primary/20 hover:bg-primary/10 text-xs sm:text-sm h-8 sm:h-9" asChild>
              <a href={project.links.playStore} target="_blank" rel="noopener noreferrer"><Play size={14} />  Play Store</a>
            </Button>
          )}
          {project.links?.appStore && (
            <Button size="sm" variant="outline" className="rounded-full gap-2 border-primary/20 hover:bg-primary/10 text-xs sm:text-sm h-8 sm:h-9" asChild>
              <a href={project.links.appStore} target="_blank" rel="noopener noreferrer"><Apple size={14} />

                [Image of Apple App Store logo]
                App Store</a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhoneCard;