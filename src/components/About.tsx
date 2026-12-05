import Image from 'next/image';
import { ArrowUpRight, Briefcase, FileText, Globe, MapPin } from 'lucide-react';
import { collaborationPrinciples, siteConfig } from '@/data/site';
import { experienceTimeline } from '@/data/experience';
import Reveal from './Reveal';

export default function About() {
  return (
    <section
      id="about"
      className="relative border-b border-[#263248] bg-[#101A33]/25 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Editorial Story */}
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Portrait & Identity Card */}
            <div className="min-w-0 lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-[#263248] bg-[#151B27]">
                <div className="relative aspect-[4/4.6] w-full bg-[#101A33]">
                  <Image
                    src={siteConfig.portraitPath}
                    alt="Zeeshan Malik portrait"
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5 space-y-3 border-t border-[#263248]">
                  <div>
                    <h3 className="text-lg font-bold text-[#F5F7FA]">{siteConfig.brandName}</h3>
                    <p className="text-xs text-[#A4ADBD]">
                      Formal Resume Name: {siteConfig.legalName}
                    </p>
                  </div>
                  <div className="space-y-1.5 text-xs text-[#A4ADBD]">
                    <p className="flex items-center gap-2">
                      <Briefcase className="h-3.5 w-3.5 text-[#7DA7FF]" aria-hidden="true" />
                      {siteConfig.companyRole}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#7DA7FF]" aria-hidden="true" />
                      Lahore, Pakistan · Remote Worldwide
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <a
                      href={siteConfig.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#263248] bg-[#0B0E14] px-3 py-2 text-xs font-semibold text-[#F5F7FA] hover:border-[#245BDB] transition-colors"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#7DA7FF]" aria-hidden="true" />
                      Formal Resume
                    </a>
                    <a
                      href={siteConfig.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#263248] bg-[#0B0E14] px-3 py-2 text-xs font-semibold text-[#F5F7FA] hover:border-[#245BDB] transition-colors"
                    >
                      <Globe className="h-3.5 w-3.5 text-[#7DA7FF]" aria-hidden="true" />
                      DivineeSoft
                      <ArrowUpRight className="h-3 w-3 text-[#7DA7FF]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio + Working Principles */}
            <div className="min-w-0 lg:col-span-8 space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7DA7FF]">
                  About &amp; Leadership
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
                  An Engineering Partner Who Understands Both Product Strategy and Production Code
                </h2>
                <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#A4ADBD]">
                  <p>
                    I&apos;m <strong className="text-[#F5F7FA]">Zeeshan Malik</strong>, a Senior
                    Mobile &amp; Full-Stack Product Engineer with{' '}
                    <strong className="text-[#F5F7FA]">
                      5+ years of hands-on product engineering experience
                    </strong>{' '}
                    and <strong className="text-[#F5F7FA]">7+ years in the software industry</strong>.
                    I also founded{' '}
                    <a
                      href={siteConfig.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#7DA7FF] underline underline-offset-4 hover:text-[#F5F7FA]"
                    >
                      DivineeSoft Technologies
                    </a>
                    , where we build mobile applications, SaaS platforms, and AI-assisted systems
                    for clients across the US, UK, Europe, and the Middle East.
                  </p>
                  <p>
                    Across agency tech-lead roles and direct founder engagements, I have seen why
                    digital products fail: teams treat mobile UI, web dashboards, APIs, and store
                    deployment as separate tasks. My philosophy is straightforward—one coherent
                    architecture, transparent weekly staging builds, and pragmatic scope decisions
                    that get reliable software into real users&apos; hands.
                  </p>
                </div>
              </div>

              {/* Working Relationship Principles */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA7FF] mb-4">
                  How Working Together Works
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {collaborationPrinciples.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[#263248] bg-[#151B27] p-5"
                    >
                      <h3 className="text-base font-semibold text-[#F5F7FA]">{item.title}</h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#A4ADBD]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Verified Experience & Leadership History */}
        <div className="mt-14 border-t border-[#263248] pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7DA7FF]">
                Career Track Record
              </p>
              <h3 className="mt-1 text-2xl font-bold text-[#F5F7FA]">
                Leadership, Agency &amp; Consulting History
              </h3>
            </div>
            <p className="text-xs text-[#A4ADBD]">
              Verified roles across DivineeSoft Technologies, engineering teams, and global clients
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {experienceTimeline.map((exp) => (
              <div
                key={`${exp.company}-${exp.role}`}
                className="rounded-xl border border-[#263248] bg-[#151B27] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-[#263248] bg-[#0B0E14] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#7DA7FF]">
                      {exp.type}
                    </span>
                    <span className="font-mono text-[11px] text-[#A4ADBD]">{exp.period}</span>
                  </div>
                  <h4 className="mt-3 text-base font-bold text-[#F5F7FA]">{exp.role}</h4>
                  <p className="text-sm font-medium text-[#7DA7FF]">{exp.company}</p>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#A4ADBD]">
                    {exp.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
