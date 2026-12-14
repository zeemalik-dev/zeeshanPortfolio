'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  Layers,
  Star,
  X,
} from 'lucide-react';
import { caseStudiesData, type CaseStudy } from '@/data/caseStudies';
import { useInquiry } from './InquiryContext';
import Reveal from './Reveal';

function ScreenshotCarousel({
  screenshots,
  title,
}: {
  screenshots: string[];
  title: string;
}) {
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((p) => (p === 0 ? screenshots.length - 1 : p - 1));
  const next = () => setIdx((p) => (p === screenshots.length - 1 ? 0 : p + 1));

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[220px] sm:w-[250px] aspect-[9/19] rounded-[2rem] border-[7px] border-[#263248] bg-[#0B0E14] overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-1/2 z-20 h-4 w-20 -translate-x-1/2 rounded-b-xl bg-[#0B0E14]" />
        <Image
          src={screenshots[idx]}
          alt={`${title} application screen ${idx + 1}`}
          fill
          sizes="(max-width: 640px) 220px, 250px"
          className="object-cover object-top"
        />

        {screenshots.length > 1 && (
          <div className="absolute inset-x-2 top-1/2 z-30 flex -translate-y-1/2 justify-between">
            <button
              type="button"
              onClick={prev}
              aria-label={`Previous ${title} screenshot`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B0E14]/80 text-white hover:bg-[#0A4BF1] transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={`Next ${title} screenshot`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B0E14]/80 text-white hover:bg-[#0A4BF1] transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {screenshots.length > 1 && (
        <div className="mt-3 flex items-center gap-1.5">
          {screenshots.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`View screen ${i + 1} of ${title}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? 'w-5 bg-[#0A4BF1]' : 'w-1.5 bg-[#263248] hover:bg-[#7DA7FF]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function LandscapeCarousel({
  screenshots,
  title,
}: {
  screenshots: string[];
  title: string;
}) {
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((p) => (p === 0 ? screenshots.length - 1 : p - 1));
  const next = () => setIdx((p) => (p === screenshots.length - 1 ? 0 : p + 1));

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full overflow-hidden rounded-xl border border-[#263248] bg-[#151B27] shadow-2xl">
        {/* Minimal browser chrome */}
        <div className="flex items-center justify-between border-b border-[#263248] bg-[#101A33] px-3.5 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#263248]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#263248]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#263248]" />
          </div>
          <span className="font-mono text-[10px] text-[#A4ADBD] truncate max-w-[180px]">
            {title}
          </span>
          <span className="font-mono text-[10px] text-[#7DA7FF]">
            {idx + 1}/{screenshots.length}
          </span>
        </div>

        <div className="relative w-full aspect-video bg-[#0B0E14]">
          <Image
            src={screenshots[idx]}
            alt={`${title} showcase ${idx + 1}`}
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-contain"
          />

          {screenshots.length > 1 && (
            <div className="absolute inset-x-2.5 top-1/2 z-20 flex -translate-y-1/2 justify-between">
              <button
                type="button"
                onClick={prev}
                aria-label={`Previous ${title} web screen`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B0E14]/80 text-white hover:bg-[#0A4BF1] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={`Next ${title} web screen`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B0E14]/80 text-white hover:bg-[#0A4BF1] transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {screenshots.length > 1 && (
        <div className="mt-3 flex items-center gap-1.5">
          {screenshots.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`View web screen ${i + 1} of ${title}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? 'w-5 bg-[#0A4BF1]' : 'w-1.5 bg-[#263248] hover:bg-[#7DA7FF]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function PosterCarousel({
  posters,
  title,
}: {
  posters: string[];
  title: string;
}) {
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((p) => (p === 0 ? posters.length - 1 : p - 1));
  const next = () => setIdx((p) => (p === posters.length - 1 ? 0 : p + 1));

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[225px] sm:w-[255px] aspect-[9/16] overflow-hidden rounded-2xl border border-[#263248] bg-[#0B0E14] shadow-2xl">
        <Image
          src={posters[idx]}
          alt={`${title} feature showcase ${idx + 1}`}
          fill
          sizes="(max-width: 640px) 225px, 255px"
          className="object-cover"
        />

        {posters.length > 1 && (
          <div className="absolute inset-x-2 top-1/2 z-20 flex -translate-y-1/2 justify-between">
            <button
              type="button"
              onClick={prev}
              aria-label={`Previous ${title} showcase`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B0E14]/80 text-white hover:bg-[#0A4BF1] transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={`Next ${title} showcase`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B0E14]/80 text-white hover:bg-[#0A4BF1] transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {posters.length > 1 && (
        <div className="mt-3 flex items-center gap-1.5">
          {posters.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`View showcase ${i + 1} of ${title}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? 'w-5 bg-[#0A4BF1]' : 'w-1.5 bg-[#263248] hover:bg-[#7DA7FF]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function CaseStudyVisual({ study }: { study: CaseStudy }) {
  const hasPortrait = study.screenshots.length > 0;
  const hasLandscape = (study.landscapeScreenshots?.length ?? 0) > 0;
  const hasPosters = (study.showcasePosters?.length ?? 0) > 0;

  const availableModes: { key: 'posters' | 'landscape' | 'portrait'; label: string }[] = [];
  if (hasPosters && study.showcasePosters) {
    availableModes.push({ key: 'posters', label: `Showcase (${study.showcasePosters.length})` });
  }
  if (hasLandscape && study.landscapeScreenshots) {
    availableModes.push({ key: 'landscape', label: `Overview (${study.landscapeScreenshots.length})` });
  }
  if (hasPortrait) {
    availableModes.push({ key: 'portrait', label: `App Screens (${study.screenshots.length})` });
  }

  const [mode, setMode] = useState<'posters' | 'landscape' | 'portrait'>(
    availableModes[0]?.key ?? 'portrait'
  );

  if (availableModes.length > 1) {
    return (
      <div className="w-full space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {availableModes.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setMode(tab.key)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                mode === tab.key
                  ? 'border-[#0A4BF1] bg-[#0A4BF1] text-[#F5F7FA]'
                  : 'border-[#263248] bg-[#151B27] text-[#A4ADBD] hover:text-[#F5F7FA]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {mode === 'posters' && study.showcasePosters && (
          <PosterCarousel posters={study.showcasePosters} title={study.title} />
        )}
        {mode === 'landscape' && study.landscapeScreenshots && (
          <LandscapeCarousel screenshots={study.landscapeScreenshots} title={study.title} />
        )}
        {mode === 'portrait' && (
          <ScreenshotCarousel screenshots={study.screenshots} title={study.title} />
        )}
      </div>
    );
  }

  if (hasPosters && study.showcasePosters) {
    return <PosterCarousel posters={study.showcasePosters} title={study.title} />;
  }

  if (hasLandscape && study.landscapeScreenshots) {
    return <LandscapeCarousel screenshots={study.landscapeScreenshots} title={study.title} />;
  }

  if (hasPortrait) {
    return <ScreenshotCarousel screenshots={study.screenshots} title={study.title} />;
  }

  if (study.previewMockup) {
    return <ArchitecturalPreview mockup={study.previewMockup} />;
  }

  return null;
}

function ArchitecturalPreview({
  mockup,
}: {
  mockup: NonNullable<CaseStudy['previewMockup']>;
}) {
  return (
    <div className="w-full rounded-xl border border-[#263248] bg-[#0B0E14] p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between gap-2 border-b border-[#263248] pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DA7FF]">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          System Architecture View
        </span>
        <span className="font-mono text-[10px] text-[#A4ADBD]">{mockup.kind}</span>
      </div>
      <div className="space-y-2.5">
        {mockup.panels.map((panel, idx) => (
          <div
            key={panel.label}
            className="rounded-lg border border-[#263248] bg-[#151B27] p-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#F5F7FA]">
                0{idx + 1}. {panel.label}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#245BDB]" aria-hidden="true" />
            </div>
            <p className="mt-1 text-xs text-[#A4ADBD] leading-relaxed">{panel.detail}</p>
          </div>
        ))}
      </div>
      <p className="font-mono text-[10px] text-[#7C879C] pt-1">{mockup.caption}</p>
    </div>
  );
}

export default function CaseStudies() {
  const [filter, setFilter] = useState<'all' | 'verified-screens' | 'platforms'>('all');
  const { activeCaseStudyId, setActiveCaseStudyId, prefillInquiryAndScroll } = useInquiry();

  const flagshipStudies = caseStudiesData.filter((c) => c.flagship);
  const additionalStudies = caseStudiesData.filter((c) => !c.flagship);

  const filteredAdditional = additionalStudies.filter((item) => {
    const hasVisuals =
      item.screenshots.length > 0 || (item.landscapeScreenshots?.length ?? 0) > 0;
    if (filter === 'verified-screens') return hasVisuals;
    if (filter === 'platforms') return !hasVisuals;
    return true;
  });

  const selectedStudy =
    caseStudiesData.find((c) => c.id === activeCaseStudyId) ?? null;

  useEffect(() => {
    if (!selectedStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCaseStudyId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedStudy, setActiveCaseStudyId]);

  return (
    <section
      id="work"
      className="relative border-b border-[#263248] bg-[#101A33]/25 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7DA7FF]">
              Selected Case Studies &amp; Shipped Work
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.75rem]">
              Real Engineering Work Across Mobile, SaaS &amp; Connected Systems
            </h2>
            <p className="text-base leading-relaxed text-[#A4ADBD] sm:text-lg">
              Each case study documents the business context, technical architecture, my exact
              engineering role, and verified evidence—with client confidentiality respected where
              applicable.
            </p>
          </div>
        </Reveal>

        {/* FLAGSHIP CASE STUDIES */}
        <div className="mt-12 space-y-8">
          {flagshipStudies.map((study, index) => (
            <Reveal key={study.id} delayMs={index * 70}>
              <article className="group rounded-2xl border border-[#263248] bg-[#151B27] p-5 sm:p-8 lg:p-10 hover:border-[#245BDB]/70 transition-colors">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                {/* Visual Column */}
                <div
                  className={`min-w-0 lg:col-span-5 flex justify-center rounded-xl border border-[#263248] bg-[#0B0E14]/90 p-5 sm:p-7 ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <CaseStudyVisual study={study} />
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`min-w-0 lg:col-span-7 space-y-5 ${
                    index % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#7DA7FF]">
                      {study.industry}
                    </span>
                    <span className="rounded-full border border-[#263248] bg-[#0B0E14] px-2.5 py-0.5 font-mono text-[10px] text-[#A4ADBD]">
                      {study.engagementType}
                    </span>
                    {study.ratingBadge && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                        {study.ratingBadge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                      {study.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#A4ADBD]">
                      {study.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#263248] bg-[#0B0E14]/70 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#A4ADBD]">
                        Business Problem
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#F5F7FA]/90">
                        {study.businessProblem}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#263248] bg-[#0B0E14]/70 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#7DA7FF]">
                        My Exact Role
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#F5F7FA]/90">
                        {study.myRole}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {study.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#263248] bg-[#0B0E14] px-2.5 py-1 font-mono text-xs text-[#F5F7FA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveCaseStudyId(study.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0A4BF1] px-4 py-2.5 text-sm font-semibold text-[#F5F7FA] hover:bg-[#245BDB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA7FF]"
                    >
                      Inspect Full Case Study
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {study.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#263248] bg-[#0B0E14] px-4 py-2.5 text-sm font-medium text-[#F5F7FA] hover:border-[#245BDB] transition-colors"
                      >
                        {link.label}
                        <ArrowUpRight className="h-4 w-4 text-[#7DA7FF]" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>

        {/* ADDITIONAL VERIFIED BUILDS */}
        <div className="mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-[#F5F7FA] sm:text-2xl">
                Additional Shipped &amp; Domain Builds
              </h3>
              <p className="text-sm text-[#A4ADBD] mt-1">
                Filter between mobile apps with direct screenshot captures and architectural case
                summaries.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'All Builds' },
                { key: 'verified-screens', label: 'With App Screenshots' },
                { key: 'platforms', label: 'AI, EdTech & Fintech' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setFilter(tab.key as 'all' | 'verified-screens' | 'platforms')
                  }
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    filter === tab.key
                      ? 'border-[#0A4BF1] bg-[#0A4BF1] text-[#F5F7FA]'
                      : 'border-[#263248] bg-[#151B27] text-[#A4ADBD] hover:text-[#F5F7FA]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAdditional.map((study) => (
              <article
                key={study.id}
                className="flex flex-col justify-between rounded-2xl border border-[#263248] bg-[#151B27] p-5 hover:border-[#245BDB]/70 transition-colors"
              >
                <div>
                  {study.screenshots.length > 0 ? (
                    <div className="relative mb-4 h-52 w-full overflow-hidden rounded-xl border border-[#263248] bg-[#0B0E14]">
                      <Image
                        src={study.screenshots[0]}
                        alt={`${study.title} mobile application preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain p-2"
                      />
                    </div>
                  ) : (study.landscapeScreenshots?.length ?? 0) > 0 && study.landscapeScreenshots ? (
                    <div className="relative mb-4 h-52 w-full overflow-hidden rounded-xl border border-[#263248] bg-[#0B0E14]">
                      <Image
                        src={study.landscapeScreenshots[0]}
                        alt={`${study.title} web application preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : study.previewMockup ? (
                    <div className="mb-4 rounded-xl border border-[#263248] bg-[#0B0E14] p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#7DA7FF]">
                        {study.engagementType}
                      </p>
                      <div className="mt-2.5 space-y-1.5">
                        {study.previewMockup.panels.map((p) => (
                          <div
                            key={p.label}
                            className="rounded-md border border-[#263248] bg-[#151B27] px-2.5 py-1.5"
                          >
                            <p className="text-[11px] font-semibold text-[#F5F7FA]">{p.label}</p>
                            <p className="text-[11px] text-[#A4ADBD] line-clamp-1">{p.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DA7FF]">
                    {study.industry}
                  </p>
                  <h4 className="mt-1 text-xl font-bold text-[#F5F7FA]">{study.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A4ADBD]">
                    {study.overview}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#263248] flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {study.techStack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[#263248] bg-[#0B0E14] px-2 py-0.5 font-mono text-[10px] text-[#A4ADBD]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveCaseStudyId(study.id)}
                    className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#7DA7FF] hover:text-[#F5F7FA] transition-colors"
                  >
                    Case Study
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* FULL CASE STUDY MODAL */}
      {selectedStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-dialog-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
          onClick={() => setActiveCaseStudyId(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#263248] bg-[#151B27] p-5 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#263248] pb-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7DA7FF]">
                  {selectedStudy.industry} · {selectedStudy.engagementType}
                </p>
                <h3
                  id="case-study-dialog-title"
                  className="mt-1.5 text-2xl font-bold text-[#F5F7FA] sm:text-3xl"
                >
                  {selectedStudy.title}
                </h3>
                <p className="mt-1 text-sm text-[#A4ADBD]">{selectedStudy.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveCaseStudyId(null)}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#263248] bg-[#0B0E14] text-[#F5F7FA] hover:border-[#245BDB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {(selectedStudy.screenshots.length > 0 ||
                (selectedStudy.landscapeScreenshots?.length ?? 0) > 0 ||
                (selectedStudy.showcasePosters?.length ?? 0) > 0) && (
                <div className="rounded-xl border border-[#263248] bg-[#0B0E14] p-5 flex justify-center">
                  <CaseStudyVisual study={selectedStudy} />
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#263248] bg-[#0B0E14]/80 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7DA7FF]">
                    01 · Context &amp; Overview
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F7FA]/90">
                    {selectedStudy.overview}
                  </p>
                </div>
                <div className="rounded-xl border border-[#263248] bg-[#0B0E14]/80 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7DA7FF]">
                    02 · Business Problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F7FA]/90">
                    {selectedStudy.businessProblem}
                  </p>
                </div>
                <div className="rounded-xl border border-[#263248] bg-[#0B0E14]/80 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7DA7FF]">
                    03 · Product Solution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F7FA]/90">
                    {selectedStudy.productSolution}
                  </p>
                </div>
                <div className="rounded-xl border border-[#263248] bg-[#0B0E14]/80 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7DA7FF]">
                    04 · My Exact Role
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F7FA]/90">
                    {selectedStudy.myRole}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#263248] bg-[#0B0E14]/80 p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#7DA7FF]">
                  05 · Technical Architecture &amp; Decisions
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F7FA]/90">
                  {selectedStudy.technicalArchitecture}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedStudy.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[#263248] bg-[#151B27] px-2.5 py-1 font-mono text-xs text-[#F5F7FA]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#263248] bg-[#0B0E14]/80 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7DA7FF]">
                    06 · Key Features
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {selectedStudy.importantFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-[#F5F7FA]/90">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7DA7FF]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#263248] bg-[#0B0E14]/80 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7DA7FF]">
                    07 · Integrations &amp; Verified Outcomes
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedStudy.integrations.map((intg) => (
                      <span
                        key={intg}
                        className="rounded border border-[#263248] bg-[#151B27] px-2 py-0.5 text-xs text-[#A4ADBD]"
                      >
                        {intg}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {selectedStudy.verifiedOutcomes.map((out) => (
                      <li key={out} className="text-xs sm:text-sm text-[#F5F7FA]/90">
                        • {out}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {selectedStudy.confidentialityNote && (
                <div className="flex items-start gap-2.5 rounded-xl border border-[#263248] bg-[#101A33]/50 p-4 text-xs text-[#A4ADBD]">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#7DA7FF]" />
                  <p>{selectedStudy.confidentialityNote}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#263248] pt-5">
                <div className="flex flex-wrap gap-2">
                  {selectedStudy.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#263248] bg-[#0B0E14] px-4 py-2.5 text-sm font-medium text-[#F5F7FA] hover:border-[#245BDB]"
                    >
                      {link.label}
                      <ArrowUpRight className="h-4 w-4 text-[#7DA7FF]" />
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const industryName = selectedStudy.industry.split('/')[0].trim();
                    setActiveCaseStudyId(null);
                    prefillInquiryAndScroll(industryName);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0A4BF1] px-5 py-2.5 text-sm font-semibold text-[#F5F7FA] hover:bg-[#245BDB]"
                >
                  Build Something Similar
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
