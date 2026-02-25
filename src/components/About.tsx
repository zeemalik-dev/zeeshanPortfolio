'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { User, ChevronRight, Mail, MapPin } from 'lucide-react';
import Reveal from './Reveal';

const About = ({ className }: { className?: string }) => {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tiltNode = tiltRef.current;
    if (tiltNode) {
      import('vanilla-tilt').then((VanillaTilt) => {
        VanillaTilt.default.init(tiltNode, {
          max: 12,
          speed: 400,
          glare: true,
          'max-glare': 0.3,
          scale: 1.02,
        });
      });
    }
  }, []);

  return (
    <section id="about" className={`relative flex items-center justify-center overflow-hidden bg-secondary/20 ${className || ''}`}>
      <div className="mx-auto px-6 sm:px-10 lg:px-12 max-w-7xl">

        {/* HEADING */}
        <Reveal options={{ origin: 'top', distance: '20px' }}>
          <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-8 md:mb-10 lg:mb-12 text-foreground flex items-center justify-center gap-3">
            <User className="w-8 h-8 md:w-12 md:h-12 text-foreground" />
            About <span className="text-primary">Me</span>
          </h2>
        </Reveal>

        {/* CONTENT WRAPPER */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 lg:gap-20">

          {/* LEFT: IMAGE */}
          {/* We keep this at 5/12 (approx 41%) so the flex-1 content takes the remaining space */}
          <Reveal
            options={{ origin: 'left', duration: 1000 }}
            className="w-full lg:!w-fit flex justify-center"
          >
            <div ref={tiltRef} className="relative cursor-pointer group">
              <div className="relative w-[260px] sm:w-[300px] lg:w-[360px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 bg-background">
                <Image
                  draggable="false"
                  className="object-cover object-top transition-all duration-500 ease-out filter grayscale group-hover:grayscale-0 group-hover:scale-110"
                  src="/assets/images/profileImage.jpg"
                  alt="Muhammad Zeeshan Aslam"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  priority={false}
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT: TEXT CONTENT */}
          {/* CHANGED: Used 'lg:flex-1' to take up all remaining space naturally */}
          <div className="w-full lg:flex-1 space-y-8 text-center lg:text-left">

            <Reveal options={{ origin: 'right', delay: 200 }}>
              <div className="space-y-2">
                <h3 className="text-xl md:text-4xl font-bold text-foreground tracking-tight">
                  I'm Muhammad Zeeshan Aslam
                </h3>
                <div className="text-lg md:text-xl font-semibold text-primary">
                  Mobile Application Developer
                </div>
              </div>
            </Reveal>

            <Reveal options={{ origin: 'right', delay: 400 }}>
              <p className="text-base text-muted-foreground font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
                I am a Mobile Application Developer based in Lahore, Pakistan. I am very passionate about improving my coding
                skills & developing applications & websites. I build Mobile Apps and Websites using <span className="text-foreground font-bold underline decoration-primary underline-offset-4">Flutter</span> and <span className="text-foreground font-bold underline decoration-primary underline-offset-4">MERN Stack</span>.
                Working for myself to improve my skills. Love to build Full-Stack clones.
              </p>
            </Reveal>

            {/* CONTACT DETAILS */}
            <Reveal options={{ origin: 'bottom', delay: 600 }}>
              <div className="flex flex-col gap-4 mt-4 items-center lg:items-start">
                <div className="flex items-center gap-3 text-sm md:text-base text-muted-foreground group">
                  <span className="font-bold text-primary flex items-center gap-2 p-2 bg-primary/10 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail size={18} />
                  </span>
                  <a href="mailto:zeemalik0110@gmail.com" className="hover:text-primary transition-colors">
                    zeemalik0110@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-3 text-sm md:text-base text-muted-foreground group">
                  <span className="font-bold text-primary flex items-center gap-2 p-2 bg-primary/10 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                    <MapPin size={18} />
                  </span>
                  <span>Lahore, Pakistan</span>
                </div>
              </div>
            </Reveal>

            {/* RESUME BUTTON */}
            <Reveal options={{ origin: 'bottom', delay: 800 }}>
              <div className="mt-8">
                <a
                  href="/assets/resume_muhammad_zeeshan_aslam.pdf"
                  target="_blank"
                  className="group inline-flex items-center gap-3 px-4 py-3 bg-primary text-primary-foreground text-sm font-bold rounded-lg shadow-lg shadow-primary/30 transition-all duration-300 hover:bg-primary/90 hover:-translate-y-1 hover:shadow-primary/50"
                >
                  <span>Resume</span>
                  <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;