import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  Layers,
  Smartphone,
} from 'lucide-react';
import { siteConfig } from '@/data/site';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B0E14] pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Restrained architectural grid & radial cobalt depth */}
      <div className="pointer-events-none absolute inset-0 bg-architect-grid opacity-45" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-cobalt-radial" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Editorial positioning & CTAs */}
          <div className="min-w-0 lg:col-span-7 space-y-6 sm:space-y-7">
            <div className="animate-fade-up inline-flex max-w-full items-center gap-2 rounded-full border border-[#263248] bg-[#151B27]/90 px-3 py-1.5 sm:px-3.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#245BDB] animate-signal-pulse" aria-hidden="true" />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[#A4ADBD] leading-snug">
                {siteConfig.primaryRole}
              </span>
            </div>

            <div className="animate-fade-up-delay-1 space-y-4">
              <h1 className="text-3xl font-bold leading-[1.08] tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.5rem]">
                From Business Idea to{' '}
                <span className="text-[#7DA7FF]">Production-Ready</span> Digital Product.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#A4ADBD] sm:text-lg">
                I help business owners and founders build dependable mobile applications, SaaS
                platforms, and intelligent digital products — taking engineering ownership from
                initial architecture through UI/UX, backend integration, testing, and app store
                launch.
              </p>
            </div>

            {/* Dual CTAs */}
            <div className="animate-fade-up-delay-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A4BF1] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F5F7FA] shadow-lg shadow-[#0A4BF1]/20 hover:bg-[#245BDB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA7FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0E14]"
              >
                Discuss Your Product
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#263248] bg-[#151B27] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F5F7FA] hover:border-[#245BDB] hover:bg-[#1A2232] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB]"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4 text-[#7DA7FF]" aria-hidden="true" />
              </a>
            </div>

            {/* Verified Credibility Indicators */}
            <div className="animate-fade-up-delay-2 grid grid-cols-1 gap-3 border-t border-[#263248]/90 pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7DA7FF]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#F5F7FA]">5+ Yrs Product Build</p>
                  <p className="text-xs text-[#A4ADBD]">7+ years in the software industry</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7DA7FF]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#F5F7FA]">Founder, DivineeSoft</p>
                  <p className="text-xs text-[#A4ADBD]">End-to-end delivery leadership</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7DA7FF]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#F5F7FA]">Full Lifecycle Scope</p>
                  <p className="text-xs text-[#A4ADBD]">iOS, Android, SaaS, APIs & AI</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Portrait + Connected Product System Card */}
          <div className="min-w-0 lg:col-span-5 animate-fade-up-delay-1">
            <div className="relative mx-auto max-w-[430px] lg:max-w-none">
              {/* Portrait Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-[#263248] bg-[#151B27]">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#101A33]">
                  <Image
                    src={siteConfig.portraitPath}
                    alt="Zeeshan Malik — Senior Mobile and Full-Stack Product Engineer"
                    fill
                    priority
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 430px, 460px"
                    className="object-cover object-top"
                  />
                  {/* Subtle bottom scrim so overlaid system strip remains high-contrast */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/70 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Identity Caption Bar inside Frame */}
                <div className="flex items-center justify-between gap-3 border-t border-[#263248] bg-[#151B27] px-4 py-3 sm:px-5">
                  <div>
                    <p className="text-sm font-semibold text-[#F5F7FA]">{siteConfig.brandName}</p>
                    <p className="font-mono text-[11px] text-[#A4ADBD]">
                      {siteConfig.companyRole}
                    </p>
                  </div>
                  <a
                    href="#industries"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#263248] bg-[#101A33] px-2.5 py-1.5 font-mono text-[11px] text-[#7DA7FF] hover:border-[#0A4BF1] transition-colors"
                  >
                    Try Explorer
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Connected Product Ecosystem Mini-Blueprint */}
              <div className="mt-3 relative overflow-hidden rounded-xl border border-[#263248] bg-[#101A33]/85 p-3.5 sm:p-4">
                <div className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] overflow-hidden" aria-hidden="true">
                  <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#7DA7FF] to-transparent animate-data-flow" />
                </div>
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DA7FF]">
                    Connected Product Stack
                  </span>
                  <span className="font-mono text-[10px] text-[#A4ADBD]">
                    1 Unified Architecture
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg border border-[#263248] bg-[#151B27] p-2.5">
                    <Smartphone className="h-4 w-4 text-[#7DA7FF]" aria-hidden="true" />
                    <p className="mt-1.5 text-xs font-semibold text-[#F5F7FA]">Mobile</p>
                    <p className="text-[11px] text-[#A4ADBD]">iOS · Android</p>
                  </div>
                  <div className="rounded-lg border border-[#263248] bg-[#151B27] p-2.5">
                    <Globe className="h-4 w-4 text-[#7DA7FF]" aria-hidden="true" />
                    <p className="mt-1.5 text-xs font-semibold text-[#F5F7FA]">Web & Admin</p>
                    <p className="text-[11px] text-[#A4ADBD]">Next.js · SaaS</p>
                  </div>
                  <div className="rounded-lg border border-[#263248] bg-[#151B27] p-2.5">
                    <Database className="h-4 w-4 text-[#7DA7FF]" aria-hidden="true" />
                    <p className="mt-1.5 text-xs font-semibold text-[#F5F7FA]">Core & AI</p>
                    <p className="text-[11px] text-[#A4ADBD]">APIs · Cloud</p>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-[#263248]/80 pt-2 text-[11px] text-[#A4ADBD]">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-[#7DA7FF]" aria-hidden="true" />
                    Stripe · Maps · Push · Realtime
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#7DA7FF]">
                    <Cpu className="h-3 w-3" aria-hidden="true" />
                    Prod-Ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
