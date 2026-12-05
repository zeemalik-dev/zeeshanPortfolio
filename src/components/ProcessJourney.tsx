'use client';

import { useState, useEffect, useRef } from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { processStages } from '@/data/process';
import Reveal from './Reveal';

export default function ProcessJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const nodes = stepRefs.current.filter((el): el is HTMLButtonElement => Boolean(el));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-stage-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.1 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const currentStage = processStages[activeIndex] ?? processStages[0];
  const progressPct = ((activeIndex + 1) / processStages.length) * 100;

  return (
    <section
      id="process"
      className="relative border-b border-[#263248] bg-[#0B0E14] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7DA7FF]">
                End-to-End Delivery Process
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.75rem]">
                How Your Product Moves From Idea to Production Launch
              </h2>
              <p className="text-base leading-relaxed text-[#A4ADBD] sm:text-lg">
                Ten structured stages built for business clarity—so you always know what is being
                built, what you receive next, and when you will test real builds.
              </p>
            </div>

            <div className="shrink-0 rounded-xl border border-[#263248] bg-[#151B27] px-4 py-3">
              <div className="flex items-center justify-between gap-6">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#A4ADBD]">
                  Active Stage
                </span>
                <span className="font-mono text-sm font-semibold text-[#7DA7FF]">
                  {currentStage.number} / {String(processStages.length).padStart(2, '0')}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-44 overflow-hidden rounded-full bg-[#0B0E14]">
                <div
                  className="h-full rounded-full bg-[#0A4BF1] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Scroll-synced 10-Stage Index */}
          <div className="min-w-0 lg:col-span-7 space-y-2.5">
            {processStages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-stage-index={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`w-full rounded-xl border p-4 sm:p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB] ${
                    isActive
                      ? 'border-[#0A4BF1] bg-[#101A33]/80 shadow-md shadow-[#0A4BF1]/10'
                      : 'border-[#263248] bg-[#151B27]/80 hover:border-[#245BDB]/60 hover:bg-[#151B27]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                          isActive
                            ? 'bg-[#0A4BF1] text-[#F5F7FA]'
                            : 'border border-[#263248] bg-[#0B0E14] text-[#7DA7FF]'
                        }`}
                      >
                        {stage.number}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base sm:text-lg font-semibold text-[#F5F7FA]">
                            {stage.title}
                          </h3>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#7DA7FF]">
                            · {stage.phaseLabel}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#A4ADBD]">
                          {stage.summary}
                        </p>

                        {/* Inline deliverables on mobile so nothing is hidden */}
                        <div className="mt-3 flex flex-wrap gap-1.5 lg:hidden">
                          {stage.clientReceives.map((deliv) => (
                            <span
                              key={deliv}
                              className="rounded-md border border-[#263248] bg-[#0B0E14] px-2 py-1 text-[11px] text-[#F5F7FA]"
                            >
                              {deliv}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <ChevronRight
                      className={`hidden sm:block mt-1 h-4 w-4 shrink-0 transition-transform ${
                        isActive ? 'translate-x-0.5 text-[#7DA7FF]' : 'text-[#7C879C]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Client Deliverable Card (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#245BDB]/50 bg-[#151B27] p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#7DA7FF]">
                  Stage {currentStage.number} · {currentStage.phaseLabel}
                </span>
                <span className="rounded-full border border-[#263248] bg-[#0B0E14] px-2.5 py-0.5 font-mono text-[10px] text-[#A4ADBD]">
                  Client Deliverable
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-bold text-[#F5F7FA]">
                {currentStage.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#A4ADBD]">
                {currentStage.summary}
              </p>

              <div className="mt-6 border-t border-[#263248] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA7FF]">
                  What You Receive
                </p>
                <ul className="mt-3.5 space-y-3">
                  {currentStage.clientReceives.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#F5F7FA]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7DA7FF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#263248] pt-5 flex items-center justify-between">
                <span className="text-xs text-[#A4ADBD]">
                  Start with a focused discovery session
                </span>
                <a
                  href="#contact"
                  className="text-sm font-semibold text-[#7DA7FF] hover:text-[#F5F7FA] transition-colors"
                >
                  Book Discovery →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
