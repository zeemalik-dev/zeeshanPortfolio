'use client';

import { useEffect } from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export default function Home() {
  useEffect(() => {
    import('scrollreveal').then((ScrollReveal) => {
      const srtop = ScrollReveal.default({
        origin: 'top',
        distance: '80px',
        duration: 1000,
        reset: true,
      });

      /* SCROLL HOME */
      srtop.reveal('.home .content h3', { delay: 200 });
      srtop.reveal('.home .content p', { delay: 200 });
      srtop.reveal('.home .content .btn', { delay: 200 });

      srtop.reveal('.home .image', { delay: 400 });
      srtop.reveal('.home .linkedin', { interval: 600 });
      srtop.reveal('.home .github', { interval: 800 });
      srtop.reveal('.home .twitter', { interval: 1000 });
      srtop.reveal('.home .telegram', { interval: 600 });
      srtop.reveal('.home .instagram', { interval: 600 });
      srtop.reveal('.home .dev', { interval: 600 });

      /* SCROLL ABOUT */
      srtop.reveal('.about .content h3', { delay: 200 });
      srtop.reveal('.about .content .tag', { delay: 200 });
      srtop.reveal('.about .content p', { delay: 200 });
      srtop.reveal('.about .content .box-container', { delay: 200 });
      srtop.reveal('.about .content .resumebtn', { delay: 200 });

      /* SCROLL SKILLS */
      srtop.reveal('.skills .container', { interval: 200 });
      srtop.reveal('.skills .container .bar', { delay: 400 });

      /* SCROLL EDUCATION */
      srtop.reveal('.education .box', { interval: 200 });

      /* SCROLL PROJECTS */
      srtop.reveal('.work .box', { interval: 200 });

      /* SCROLL EXPERIENCE */
      srtop.reveal('.experience .timeline', { delay: 400 });
      srtop.reveal('.experience .timeline .container', { interval: 400 });

      /* SCROLL CONTACT */
      srtop.reveal('.contact .container', { delay: 400 });
      srtop.reveal('.contact .container .form-group', { delay: 400 });
    });
  }, []);

  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Education />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
}
