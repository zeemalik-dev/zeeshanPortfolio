// HeroSection.tsx (cleaned classes version)
"use client";

import { useEffect, useRef, useState } from "react";
import Typed from "typed.js";
import Image from "next/image";
import Particles from "@tsparticles/react";
import { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { particlesOptions } from "../lib/particlesConfig";
import Socials from "./Socials";
import { Button } from "./ui/button";

export default function HeroSection() {
  const typedEl = useRef<HTMLSpanElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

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
      backSpeed: 25,
      backDelay: 500,
    });

    return () => typed.destroy();
  }, []);

  useEffect(() => {
    if (!tiltRef.current) return;

    import("vanilla-tilt").then((VanillaTilt) => {
      VanillaTilt.default.init(tiltRef.current!, {
        max: 8,
        speed: 400,
        glare: true,
        "max-glare": 1,
      });
    });
  }, []);

  return (
    <section id="home" className="relative flex flex-wrap gap-6 min-h-screen items-center pt-40 overflow-hidden">
      {init && (
        <Particles id="particles-js" options={particlesOptions as any} className="absolute inset-0 h-full w-full" />
      )}

      {/* LEFT SECTION */}
      <div className="flex-1 min-w-[40rem] z-[1] pt-4 flex flex-col gap-2 text-center md:text-left">
        <h2 className="text-5xl md:text-6xl font-bold text-[#003b57] leading-tight">
          Hi There, <br /> I'm
          <span className="text-[#ff7300] block md:inline"> Muhammad Zeeshan Aslam</span>
        </h2>

        <p className="text-3xl text-black font-semibold py-4">
          I am into
          <span ref={typedEl} className="text-4xl text-blue-900 ml-2"></span>
        </p>
        <Button className="w-fit">
          <a
            href="#about"
          >
            <span>About Me</span>
          </a>
        </Button>
        <div className="mt-8">
          <Socials />
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="flex-1 min-w-[40rem] z-[1] flex justify-center md:justify-end">
        <div ref={tiltRef}>
          <Image
            draggable="false"
            src="/assets/images/profileImage.png"
            alt="Profile"
            width={400}
            height={400}
            priority
            className="w-[70%] rounded-full shadow-md cursor-pointer ml-24 hover:shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
