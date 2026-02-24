// src/app/page.tsx
'use client';

import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import MoreProjects from '@/components/MoreProjects';
import Reveal from '@/components/Reveal'; // Import the new wrapper

export default function Home() {
  return (
    <main className="overflow-hidden"> {/* Prevent horizontal scroll issues */}

      {/* Hero: Coming from Top */}
      <Reveal options={{ origin: 'top', delay: 200 }}>
        <Hero />
      </Reveal>

      {/* About: Coming from Bottom */}
      <Reveal options={{ origin: 'bottom', delay: 200 }}>
        <About />
      </Reveal>

      {/* Projects: Coming from Right */}
      <Reveal options={{ origin: 'right', distance: '100px' }}>
        <Projects />
      </Reveal>

      <Reveal>
        <MoreProjects />
      </Reveal>

      {/* Skills: Coming from Left */}
      <Reveal options={{ origin: 'left', distance: '100px', duration: 1200 }}>
        <Skills />
      </Reveal>

      {/* Education: Default Bottom Reveal */}
      <Reveal>
        <Education />
      </Reveal>

      {/* Experience: Reveal with slight stagger or delay */}
      <Reveal options={{ interval: 200 }}>
        <Experience />
      </Reveal>

      {/* Contact: Simple Fade Up */}
      <Reveal options={{ origin: 'bottom' }}>
        <Contact />
      </Reveal>

    </main>
  );
}