'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProjectCardProps {
  images: string[];
}

const ProjectCard = ({ images }: ProjectCardProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="min-w-[330px] max-w-[330px] h-[600px] bg-black rounded-[30px] border-2 border-[#333] relative overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)] mx-auto">
      {/* Mobile Notch/Speaker area (optional, for aesthetics) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[25px] bg-black z-20 rounded-b-[15px]"></div>

      <div className="w-full h-full relative bg-white rounded-[25px] overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((img, idx) => (
            <div key={idx} className="min-w-full h-full relative">
              <Image
                src={img}
                alt={`Slide ${idx + 1}`}
                fill
                className="object-cover"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button
          className="absolute top-1/2 left-[10px] -translate-y-1/2 bg-[rgba(0,0,0,0.5)] text-white border-none p-[10px] cursor-pointer z-[10] rounded-full hover:bg-[rgba(0,0,0,0.8)] transition-colors"
          onClick={(e) => { e.stopPropagation(); prevSlide(); }}
        >
          <i className="fas fa-chevron-left"></i>
        </button>
        <button
          className="absolute top-1/2 right-[10px] -translate-y-1/2 bg-[rgba(0,0,0,0.5)] text-white border-none p-[10px] cursor-pointer z-[10] rounded-full hover:bg-[rgba(0,0,0,0.8)] transition-colors"
          onClick={(e) => { e.stopPropagation(); nextSlide(); }}
        >
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
