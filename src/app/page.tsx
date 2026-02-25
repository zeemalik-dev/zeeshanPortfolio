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

export default function Home() {
  const sectionPadding = "py-12 lg:py-16";
  return (
    <main className="overflow-hidden">
      <Hero className={sectionPadding} />
      <About className={sectionPadding} />
      {/* <Projects className={sectionPadding} /> */}
      <MoreProjects className={sectionPadding} />
      <Skills className={sectionPadding} />
      <Education className={sectionPadding} />
      <Experience className={sectionPadding} />
      <Contact className={sectionPadding} />
    </main>
  );
}