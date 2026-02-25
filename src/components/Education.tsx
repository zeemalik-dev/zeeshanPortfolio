'use client';

import Image from 'next/image';
import { GraduationCap, Calendar } from 'lucide-react';
import { educationData } from '@/data/education';
import Reveal from './Reveal';

const Education = ({ className }: { className?: string }) => {
  return (
    <section id="education" className={`bg-background relative overflow-hidden ${className || ''}`}>
      <div className="container mx-auto px-6 sm:px-10 lg:px-12 max-w-7xl">

        {/* HEADING */}
        <Reveal options={{ origin: 'top', distance: '20px' }}>
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground inline-flex items-center gap-3 justify-center">
              <GraduationCap className="w-8 h-8 md:w-12 md:h-12 text-primary" />
              My <span className="text-primary">Education</span>
            </h2>
            <p className="text-lg text-muted-foreground font-medium italic max-w-2xl mx-auto">
              "Education is not the learning of facts, but the training of the mind to think."
            </p>
          </div>
        </Reveal>

        {/* EDUCATION GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {educationData.map((edu, index) => (
            <Reveal
              key={index}
              options={{ interval: 200, origin: 'bottom' }}
              className="h-full"
            >
              <div
                className="
                  group h-full flex flex-col 
                  bg-secondary/20 border border-border rounded-2xl overflow-hidden
                  transition-all duration-300 ease-out
                  hover:bg-card hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 hover:border-primary/30
                "
              >
                {/* IMAGE CONTAINER */}
                {/* h-48 ensures consistent height for all images */}
                <div className="relative w-full h-56 overflow-hidden bg-white">
                  <Image
                    unoptimized
                    draggable="false"
                    src={edu.image}
                    alt={edu.school}
                    fill
                    className="object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Overlay gradient for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* CONTENT CONTAINER */}
                <div className="flex flex-col flex-grow p-6 space-y-4">

                  {/* Degree & School */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-base font-semibold text-primary">
                      {edu.school}
                    </p>
                  </div>

                  {/* Divider line */}
                  <div className="w-12 h-1 bg-primary/20 rounded-full group-hover:w-full group-hover:bg-primary/50 transition-all duration-500"></div>

                  {/* Year */}
                  <div className="mt-auto pt-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Calendar size={16} className="text-primary" />
                    {edu.period}
                  </div>
                </div>

              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;