"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import Socials from "./Socials";
import { Button } from "./ui/button";

export default function HeroSection() {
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

    // Dynamic import ensures this only runs on client side
    import("vanilla-tilt").then((VanillaTilt) => {
      VanillaTilt.default.init(tiltRef.current!, {
        max: 15,          // Max tilt rotation (degrees)
        speed: 400,       // Speed of the enter/exit transition
        glare: true,      // Add a light glare effect
        "max-glare": 0.3, // Opacity of glare
        scale: 1.05,      // Slight zoom on hover
      });
    });
  }, []);

  return (
    <section id="home" className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden py-12 lg:py-0 !pt-16">

      <div className="mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT (Text) */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 space-y-6">

            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-medium text-foreground">
                Hi There, I'm
              </h2>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-primary via-indigo-500 to-blue-500 bg-clip-text text-transparent">
                  Muhammad
                </span>
                <br />
                <span className="text-foreground">Zeeshan Aslam</span>
              </h1>
            </div>

            <div className="text-xl md:text-2xl font-medium text-muted-foreground h-[60px] sm:h-auto">
              I am into <span ref={typedEl} className="text-primary font-bold"></span>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Passionate about building seamless mobile experiences and robust software solutions.
              Turning complex problems into elegant code.
            </p>

            {/* BUTTONS GROUP */}
            <div className="flex flex-wrap gap-4 pt-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                <a href="#about">
                  About Me <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
            </div>

            {/* SOCIALS */}
            <div className="w-full flex justify-center lg:justify-start">
              <Socials />
            </div>
          </div>

          {/* RIGHT CONTENT (Image) */}
          <div className="flex justify-center order-1 lg:order-2 mb-8 lg:mb-0 relative z-10">
            {/* Tilt Wrapper */}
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
          </div>

        </div>
      </div>
    </section>
  );
}