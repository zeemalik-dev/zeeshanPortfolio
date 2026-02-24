'use client';

import Image from 'next/image';
import { Briefcase, Calendar } from 'lucide-react';
import { experienceData } from '@/data/experience';
import Reveal from './Reveal';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const Experience = ({ className }: { className?: string }) => {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  return (
    <section id="experience" className={`bg-secondary/20 relative overflow-hidden ${className || ''}`}>
      <div className="container mx-auto px-6 sm:px-10 lg:px-12 max-w-6xl">

        {/* HEADING */}
        <Reveal options={{ origin: 'top', distance: '20px' }}>
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground inline-flex items-center gap-3 justify-center">
              <Briefcase className="w-8 h-8 md:w-12 md:h-12 text-primary" />
              My <span className="text-primary">Experience</span>
            </h2>
          </div>
        </Reveal>

        {/* TIMELINE CONTAINER */}
        <div className="relative mt-12">

          {/* VERTICAL LINE */}
          <div className="absolute top-0 bottom-0 w-1 bg-primary/30 left-4 md:left-1/2 md:-ml-0.5 rounded-full"></div>

          {experienceData.map((exp, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                className={`
                  relative flex items-center mb-12 md:mb-16
                  justify-start
                  ${isLeft ? 'md:justify-end' : 'md:justify-start'}
                `}
              >

                {/* TIMELINE DOT */}
                <div className="
                  absolute left-4 md:left-1/2 md:-translate-x-1/2 
                  w-5 h-5 rounded-full bg-white border-[4px] border-primary
                  shadow-[0_0_0_3px_rgba(var(--primary),0.3)] z-20
                "></div>

                {/* ANIMATION WRAPPER */}
                <Reveal
                  className={`
                    w-full pl-12 md:pl-0 md:w-[45%] 
                    ${!isLeft ? 'md:ml-[55%]' : 'md:mr-[55%]'}
                  `}
                  options={{
                    origin: isDesktop ? (isLeft ? 'left' : 'right') : 'bottom',
                    distance: '20px',
                    duration: 800
                  }}
                >
                  <div
                    className="
                      relative group p-6 
                      /* COLORFUL CARD BACKGROUND */
                      bg-primary 
                      text-primary-foreground
                      rounded-xl shadow-lg 
                      transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/40
                    "
                  >
                    {/* CSS ARROW (Matches Card Color) */}
                    <div
                      className={`
                        absolute top-6 w-0 h-0 border-y-[10px] border-y-transparent
                        /* Mobile: Arrow always on left, matching primary color */
                        border-r-[12px] border-r-primary -left-3
                        /* Desktop overrides */
                        md:border-r-0 md:border-l-0
                        ${isLeft
                          ? 'md:border-l-[12px] md:border-l-primary md:-right-3 md:left-auto' // Arrow on Right
                          : 'md:border-r-[12px] md:border-r-primary md:-left-3' // Arrow on Left
                        }
                      `}
                    ></div>

                    {/* CARD CONTENT */}
                    <div className="flex gap-5 items-start sm:items-center">

                      {/* COMPANY LOGO (White bg to ensure logo pops) */}
                      <div className="shrink-0 size-12 md:size-16 rounded-full bg-white p-1.5 shadow-md flex items-center justify-center overflow-hidden">
                        <Image
                          src={exp.logo || '/assets/images/default-company.png'}
                          alt={exp.company}
                          width={64}
                          height={64}
                          className="object-contain rounded-full"
                        />
                      </div>

                      {/* TEXT INFO */}
                      <div className="flex-1 space-y-1">
                        <h3 className="text-base sm:text-lg md:text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                          {exp.role}
                        </h3>
                        <h4 className="text-sm sm:text-base md:text-lg font-semibold text-white/90">
                          {exp.company}
                        </h4>
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-white/70 font-medium mt-1">
                          <Calendar size={14} className="text-emerald-300" />
                          {exp.period}
                        </div>
                      </div>
                    </div>

                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;