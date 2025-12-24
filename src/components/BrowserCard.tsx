'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, RotateCw, Lock, LayoutGrid, X } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  images: string[];
  links?: {
    preview?: string;
  };
};

export default function BrowserCard({ project }: { project: Project }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const autoScrollTimer = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll functionality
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
    <div className="flex flex-col items-center group w-full">

      {/* Browser Window Frame */}
      <div
        className="relative w-full aspect-[16/10] bg-background border border-border/40 rounded-xl shadow-2xl overflow-hidden transition-all duration-300 group-hover:shadow-primary/10 group-hover:-translate-y-2 ring-1 ring-border/50"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Title Bar / Toolbar */}
        <div className="h-10 bg-secondary/80 border-b border-border flex items-center px-4 gap-4 backdrop-blur-sm">
          {/* Window Controls */}
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          </div>

          {/* Navigation Controls (Mock) */}
          <div className="flex gap-3 text-muted-foreground/50">
            <ArrowLeft size={14} />
            <ArrowRight size={14} />
            <RotateCw size={14} />
          </div>

          {/* Address Bar */}
          <div className="flex-1 h-6 bg-background/50 rounded-md flex items-center px-3 text-[10px] sm:text-xs text-muted-foreground gap-2 max-w-lg mx-auto border border-border/20">
            <Lock size={10} className="text-emerald-500" />
            <span className="truncate opacity-70">https://{project.title.toLowerCase().replace(/\s+/g, '-')}.com</span>
          </div>

          {/* Menu Mock */}
          <div className="hidden sm:flex items-center text-muted-foreground/40 gap-3">
            <LayoutGrid size={14} />
          </div>

        </div>

        {/* Content Area (Screen) */}
        <div className="relative w-full h-[calc(100%-2.5rem)] bg-white dark:bg-zinc-900 group-hover:bg-zinc-50 dark:group-hover:bg-zinc-900/80 transition-colors duration-500">

          {project.images.map((img, index) => (
            <Image
              key={index}
              src={img}
              alt={`${project.title} screenshot ${index + 1}`}
              fill
              className={`object-cover object-top transition-opacity duration-700 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
            />
          ))}

          {/* Overlay Gradient (Bottom) */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
            <h3 className="text-white font-bold text-xl drop-shadow-md translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              {project.title}
            </h3>
            <p className="text-white/80 text-sm line-clamp-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
              {project.description}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
