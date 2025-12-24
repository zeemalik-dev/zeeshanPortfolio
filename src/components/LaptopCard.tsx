'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

type Project = {
  title: string;
  description: string;
  images: string[];
  links?: {
    preview?: string;
  };
};

export default function LaptopCard({ project }: { project: Project }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoScrollTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isHovered && project.images.length > 1) {
      autoScrollTimer.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
      }, 2500);
    } else {
      if (autoScrollTimer.current) clearInterval(autoScrollTimer.current);
    }
    return () => {
      if (autoScrollTimer.current) clearInterval(autoScrollTimer.current);
    };
  }, [isHovered, project.images.length]);

  return (
    <div className="flex flex-col items-center group w-full perspective-[2000px]">

      {/* Laptop Lid (Screen) */}
      <div
        className="relative w-full aspect-[16/10] bg-gray-900 rounded-[1rem] sm:rounded-[1.5rem] border-[8px] sm:border-[10px] border-gray-800 shadow-xl overflow-hidden transition-all duration-300 group-hover:-translate-y-2 ring-1 ring-white/10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Camera Dot */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-black/50 ring-1 ring-white/20 z-20"></div>

        {/* Screen Content */}
        <div className="relative w-full h-full bg-black overflow-hidden rounded-[0.5rem] sm:rounded-[0.8rem]">
          {project.images.map((img, index) => (
            <Image
              key={index}
              src={img}
              alt={`${project.title} screenshot ${index + 1}`}
              fill
              className={`object-cover object-center transition-opacity duration-700 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
            />
          ))}

          {/* Overlay Info */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-6 backdrop-blur-[2px]">
            <h3 className="text-white font-bold text-2xl drop-shadow-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              {project.title}
            </h3>
            <p className="text-white/90 text-sm mt-2 max-w-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
              {project.description}
            </p>
          </div>
        </div>
      </div>

      {/* Laptop Base (Keyboard Area) */}
      <div className="relative w-[110%] h-4 sm:h-5 bg-gray-800 rounded-b-xl sm:rounded-b-2xl shadow-2xl -mt-1 z-10 flex items-center justify-center border-t border-gray-700/50">
        <div className="w-16 h-1 bg-gray-700/50 rounded-full mt-1"></div>
      </div>

      {/* Reflection Shadow */}
      <div className="w-[90%] h-4 bg-black/20 blur-xl rounded-full mt-2 transition-all duration-300 group-hover:w-[80%] group-hover:bg-black/10"></div>

    </div>
  );
}
