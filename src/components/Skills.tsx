'use client';

import { Laptop } from 'lucide-react';
import { skillsData } from '@/data/skills';
import Reveal from './Reveal';

const Skills = () => {
  return (
    <section
      id="skills"
      className="w-full min-h-[70vh] relative bg-gradient-to-br from-emerald-600 to-primary flex items-center justify-center py-20 overflow-hidden"
    >
      {/* Optional: subtle texture overlay */}
      <div className="absolute inset-0 bg-[url('/assets/grid-pattern.svg')] opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 sm:px-10 lg:px-12 max-w-6xl relative z-10">
        {/* HEADING */}
        <Reveal options={{ origin: 'top', distance: '40px' }}>
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white inline-flex items-center gap-3 justify-center drop-shadow-md">
              <Laptop className="w-8 h-8 md:w-10 md:h-10 text-emerald-300" />
              Skills & <span className="text-emerald-300">Abilities</span>
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto text-lg font-medium">
              A showcase of the technologies and tools I use to build seamless digital experiences.
            </p>
          </div>
        </Reveal>

        {/* SKILLS CONTAINER */}
        {/* Changed from 'grid' to 'flex flex-wrap' to allow variable widths */}
        <div className="flex flex-wrap justify-center gap-4">
          {skillsData.map((skill, index) => (
            <Reveal
              width='fit-content'
              key={index}
              options={{ interval: 30, origin: 'bottom', distance: '20px' }}
            >
              <div
                className="
                  group relative flex items-center gap-3 
                  /* Dynamic padding: wider on sides */
                  px-5 py-3.5
                  rounded-full 
                  /* Glassmorphism */
                  bg-white/10 backdrop-blur-md border border-white/20
                  shadow-lg shadow-black/5
                  cursor-default
                  transition-all duration-300 ease-out
                  hover:bg-white/20 hover:scale-105 hover:-translate-y-1 hover:shadow-xl hover:border-emerald-300/50
                "
              >
                {/* ICON */}
                <div className="shrink-0 text-white/90 group-hover:text-emerald-300 transition-colors duration-300 drop-shadow-sm">
                  <skill.icon className="text-xl" />
                </div>

                {/* SKILL NAME */}
                {/* whitespace-nowrap prevents text from breaking into two lines */}
                <span className="text-sm font-semibold text-white whitespace-nowrap group-hover:text-emerald-100 transition-colors">
                  {skill.name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;