"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Socials from "./Socials";
import { Button } from "./ui/button";
import Reveal from "./Reveal"; // Import the Reveal wrapper

export default function HeroSection({ className }: { className?: string }) {
  const typedEl = useRef<HTMLSpanElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  // 1. TYPED.JS EFFECT
  useEffect(() => {
    if (!typedEl.current) return;

    const typed = new Typed(typedEl.current, {
      strings: [
        "Mobile Application Developer",
        "Software Engineer",
        "Mobile Product Manager",
        "Team Lead Manager",
        "Product Development Specialist",
      ],
      loop: true,
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 1500,
    });

    return () => typed.destroy();
  }, []);

  // 2. VANILLA TILT EFFECT
  useEffect(() => {
    if (!tiltRef.current) return;

    import("vanilla-tilt").then((VanillaTilt) => {
      VanillaTilt.default.init(tiltRef.current!, {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.3,
        scale: 1.05,
      });
    });
  }, []);

  return (
    <section id="home" className={`relative min-h-[calc(100vh-120px)] flex items-center justify-center overflow-hidden pt-28 lg:!pt-20 ${className || ''}`}>

      <div className="mx-auto px-6 sm:px-10 lg:px-12 md:py-10 w-full max-w-7xl">
        <div className="w-full flex items-center justify-between lg:flex-row flex-col">

          {/* LEFT CONTENT (Text) */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 space-y-6">

            {/* 1. Headings: Reveal from Top */}
            <Reveal options={{ origin: 'top', delay: 200, duration: 1000 }}>
              <div className="space-y-2">
                <p className="text-2xl md:text-3xl font-medium text-foreground">
                  Hi There, I'm
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight">
                  <span className="bg-gradient-to-r from-primary via-indigo-500 to-blue-500 bg-clip-text text-transparent">
                    Muhammad
                  </span>
                  <br />
                  <span className="text-foreground">Zeeshan Aslam</span>
                </h1>
              </div>
            </Reveal>

            {/* 2. Typed Text: Reveal from Left (Delayed) */}
            <Reveal options={{ origin: 'left', delay: 400 }}>
              <div className="text-xl md:text-2xl font-medium text-muted-foreground h-[60px] sm:h-auto">
                I am into <span ref={typedEl} className="text-primary font-bold"></span>
              </div>
            </Reveal>

            {/* 3. Description: Reveal from Left (More Delayed) */}
            <Reveal options={{ origin: 'left', delay: 600 }}>
              <p className="text-muted-foreground leading-relaxed max-w-lg">
                Passionate about building seamless mobile experiences and robust software solutions.
                Turning complex problems into elegant code.
              </p>
            </Reveal>

            {/* 4. Buttons: Reveal from Bottom */}
            <Reveal options={{ origin: 'bottom', delay: 800 }}>
              <div className="flex flex-wrap gap-4 pt-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                  <a href="#about">
                    About Me <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </div>
            </Reveal>

            {/* 5. Socials: Reveal from Bottom (Last) */}
            <Reveal options={{ origin: 'bottom', delay: 1000 }}>
              <div className="w-full flex justify-center lg:justify-start">
                <Socials />
              </div>
            </Reveal>
          </div>

          {/* RIGHT CONTENT (Image) */}
          <div className="flex justify-center order-1 lg:order-2 mb-8 lg:mb-0 relative z-10">
            {/* Image: Reveal from Right (or Zoom in) */}
            <Reveal options={{ origin: 'right', distance: '30px', duration: 1200, delay: 400 }}>
              {/* Tilt Wrapper inside the Reveal Wrapper ensures no conflict between animations */}
              <div
                ref={tiltRef}
                className="relative w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] lg:w-[420px] lg:h-[420px] rounded-full shadow-2xl shadow-primary/20 bg-gradient-to-b from-primary/20 to-transparent p-2 border border-primary/10 backdrop-blur-sm"
              >
                <div className="relative w-full h-full rounded-full overflow-hidden bg-secondary">
                  <Image
                    src="/assets/images/profileImage.png"
                    alt="Muhammad Zeeshan Aslam"
                    fill
                    priority
                    className="object-cover object-top hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}