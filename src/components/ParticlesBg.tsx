"use client";

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { particlesOptions } from "@/lib/particlesConfig"; // Adjust path if needed

const ParticlesBg = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={particlesOptions as any}
      // CRITICAL FOR REPULSE: 
      // -z-10 puts it behind text
      // But user pointer events must pass through upper layers if not on text
      className="absolute inset-0 -z-10"
    />
  );
};

export default ParticlesBg;