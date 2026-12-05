'use client';

import { useState, useMemo } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Layers,
  Monitor,
  Search,
  Server,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { industriesData, type IndustryScenario } from '@/data/industries';
import { caseStudiesData } from '@/data/caseStudies';
import { useInquiry } from './InquiryContext';
import Reveal from './Reveal';

export default function IndustryExplorer() {
  const [activeId, setActiveId] = useState<string>('barbershop-beauty');
  const [query, setQuery] = useState('');
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const { prefillInquiryAndScroll, openCaseStudyAndScroll } = useInquiry();

  const filteredIndustries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return industriesData;
    return industriesData.filter(
      (ind) =>
        ind.name.toLowerCase().includes(q) ||
        ind.tagline.toLowerCase().includes(q)
    );
  }, [query]);

  const activeIndustry: IndustryScenario = useMemo(() => {
    return (
      industriesData.find((item) => item.id === activeId) ?? industriesData[0]
    );
  }, [activeId]);

  const relatedStudies = useMemo(() => {
    return caseStudiesData.filter((study) =>
      activeIndustry.relatedCaseStudyIds.includes(study.id)
    );
  }, [activeIndustry]);

  const handleSelectIndustry = (id: string) => {
    setActiveId(id);
    setActiveScreenIdx(0);
  };

  return (
    <section
      id="industries"
      className="relative border-b border-[#263248] bg-[#0B0E14] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7DA7FF]">
                Interactive Product Configurator
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.75rem]">
                Explore How I Architect Products for Your Industry
              </h2>
              <p className="text-base leading-relaxed text-[#A4ADBD] sm:text-lg">
                Select a sector below to inspect the core business bottleneck, connected mobile and
                web surfaces, key workflows, and any verified related builds.
              </p>
            </div>

            {/* Quick search for 17 industries */}
            <div className="w-full lg:w-72">
              <label htmlFor="industry-filter" className="sr-only">
                Filter industries
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7C879C]"
                  aria-hidden="true"
                />
                <input
                  id="industry-filter"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter 17 industries..."
                  className="w-full rounded-xl border border-[#263248] bg-[#151B27] py-2.5 pl-10 pr-4 text-sm text-[#F5F7FA] placeholder:text-[#7C879C] focus:border-[#245BDB] focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Industry Selector Grid / Mobile Scroll Strip */}
        <div
          role="region"
          aria-label="Select business industry"
          className="mt-8"
        >
          {/* Mobile clean selector + horizontal pills */}
          <div className="mb-4 sm:hidden">
            <label htmlFor="mobile-industry-select" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A4ADBD] mb-2">
              Choose Industry ({industriesData.length})
            </label>
            <select
              id="mobile-industry-select"
              value={activeId}
              onChange={(e) => handleSelectIndustry(e.target.value)}
              className="w-full rounded-xl border border-[#263248] bg-[#151B27] px-3.5 py-3 text-sm font-medium text-[#F5F7FA] focus:border-[#245BDB] focus:outline-none"
            >
              {industriesData.map((ind) => (
                <option key={ind.id} value={ind.id}>
                  {ind.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {filteredIndustries.length > 0 ? (
              filteredIndustries.map((ind) => {
                const isSelected = ind.id === activeId;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectIndustry(ind.id)}
                    className={`rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB] ${
                      isSelected
                        ? 'border-[#0A4BF1] bg-[#0A4BF1] text-[#F5F7FA] shadow-md shadow-[#0A4BF1]/20'
                        : 'border-[#263248] bg-[#151B27] text-[#A4ADBD] hover:border-[#245BDB] hover:text-[#F5F7FA]'
                    }`}
                  >
                    {ind.name}
                  </button>
                );
              })
            ) : (
              <p className="text-sm text-[#A4ADBD] py-2">
                No matching industry for &ldquo;{query}&rdquo;. Clear the search to view all 17 sectors.
              </p>
            )}
          </div>
        </div>

        {/* Central Dynamic Product Canvas */}
        <div
          key={activeIndustry.id}
          className="mt-8 animate-panel-swap rounded-2xl border border-[#263248] bg-[#151B27] p-5 sm:p-8 lg:p-10"
        >
          {/* Top Header of Selected Industry */}
          <div className="flex flex-col gap-4 border-b border-[#263248] pb-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#7DA7FF]">
                  {activeIndustry.name}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] ${
                    activeIndustry.isIllustrativeConcept
                      ? 'border-[#263248] bg-[#101A33] text-[#A4ADBD]'
                      : 'border-[#245BDB]/60 bg-[#0A4BF1]/15 text-[#7DA7FF]'
                  }`}
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {activeIndustry.isIllustrativeConcept
                    ? 'Illustrative Product Architecture'
                    : 'Includes Verified Shipped Work'}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                {activeIndustry.tagline}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#A4ADBD]">
                {activeIndustry.intro}
              </p>
            </div>

            <button
              type="button"
              onClick={() => prefillInquiryAndScroll(activeIndustry.name)}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A4BF1] px-5 py-3 text-sm font-semibold text-[#F5F7FA] hover:bg-[#245BDB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA7FF]"
            >
              Discuss a {activeIndustry.shortLabel} Product
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Problem vs Solution Row */}
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-[#263248] bg-[#0B0E14]/80 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A4ADBD]">
                Common Business Bottleneck
              </p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#F5F7FA]">
                {activeIndustry.businessProblem}
              </p>
            </div>
            <div className="rounded-xl border border-[#245BDB]/40 bg-[#101A33]/65 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA7FF]">
                Proposed Digital Solution
              </p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#F5F7FA]">
                {activeIndustry.digitalSolution}
              </p>
            </div>
          </div>

          {/* Connected Surfaces: Mobile Device + Web Dashboard + Backend Layer */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Mobile App Surface Mockup */}
            <div className="min-w-0 lg:col-span-5 rounded-xl border border-[#263248] bg-[#0B0E14] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#7DA7FF]">
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                    Mobile Surface
                  </span>
                  <span className="rounded-full border border-[#263248] bg-[#151B27] px-2.5 py-0.5 font-mono text-[10px] text-[#A4ADBD]">
                    {activeIndustry.mobileSurface.statusPill}
                  </span>
                </div>
                <h4 className="mt-3 text-lg font-semibold text-[#F5F7FA]">
                  {activeIndustry.mobileSurface.appName}
                </h4>
                <p className="text-xs text-[#A4ADBD]">
                  Primary user: {activeIndustry.mobileSurface.primaryUser}
                </p>

                {/* Interactive Screen Switcher */}
                <div className="mt-4 rounded-2xl border border-[#263248] bg-[#151B27] p-4">
                  <div className="mb-3 flex items-center justify-between border-b border-[#263248] pb-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#A4ADBD]">
                      Screen {activeScreenIdx + 1} of{' '}
                      {activeIndustry.mobileSurface.screens.length}
                    </span>
                    <span className="font-mono text-[10px] text-[#7DA7FF]">
                      {activeIndustry.mobileSurface.keyMetricLabel}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#F5F7FA]">
                    {activeIndustry.mobileSurface.screens[activeScreenIdx] ??
                      activeIndustry.mobileSurface.screens[0]}
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="h-2.5 w-4/5 rounded bg-[#263248]" />
                    <div className="h-2.5 w-3/5 rounded bg-[#101A33]" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activeIndustry.mobileSurface.screens.map((screenName, idx) => (
                      <button
                        key={screenName}
                        type="button"
                        onClick={() => setActiveScreenIdx(idx)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          idx === activeScreenIdx
                            ? 'bg-[#0A4BF1] text-[#F5F7FA]'
                            : 'bg-[#0B0E14] text-[#A4ADBD] hover:text-[#F5F7FA]'
                        }`}
                      >
                        {idx + 1}. {screenName}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Web Dashboard + Backend Layer */}
            <div className="min-w-0 lg:col-span-7 flex flex-col gap-4">
              {/* Web / Admin Console */}
              <div className="rounded-xl border border-[#263248] bg-[#0B0E14] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#7DA7FF]">
                    <Monitor className="h-4 w-4" aria-hidden="true" />
                    Web &amp; Admin Surface
                  </span>
                  <span className="rounded-full border border-[#263248] bg-[#151B27] px-2.5 py-0.5 font-mono text-[10px] text-[#A4ADBD]">
                    {activeIndustry.webSurface.liveStateLabel}
                  </span>
                </div>
                <h4 className="mt-3 text-lg font-semibold text-[#F5F7FA]">
                  {activeIndustry.webSurface.portalName}
                </h4>
                <p className="text-xs text-[#A4ADBD]">
                  Operator: {activeIndustry.webSurface.primaryOperator}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {activeIndustry.webSurface.modules.map((mod) => (
                    <div
                      key={mod}
                      className="rounded-lg border border-[#263248] bg-[#151B27] p-3"
                    >
                      <Layers className="h-3.5 w-3.5 text-[#7DA7FF]" aria-hidden="true" />
                      <p className="mt-2 text-xs font-medium text-[#F5F7FA] leading-snug">
                        {mod}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Backend & Integrations */}
              <div className="rounded-xl border border-[#263248] bg-[#0B0E14] p-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7DA7FF]">
                      <Server className="h-3.5 w-3.5" aria-hidden="true" />
                      Backend Services
                    </span>
                    <ul className="mt-2.5 space-y-1.5">
                      {activeIndustry.backendLayer.services.map((svc) => (
                        <li
                          key={svc}
                          className="flex items-center gap-2 text-xs sm:text-sm text-[#F5F7FA]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#245BDB]" aria-hidden="true" />
                          {svc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7DA7FF]">
                      <Database className="h-3.5 w-3.5" aria-hidden="true" />
                      Key Integrations
                    </span>
                    <ul className="mt-2.5 space-y-1.5">
                      {activeIndustry.backendLayer.integrations.map((intg) => (
                        <li
                          key={intg}
                          className="flex items-center gap-2 text-xs sm:text-sm text-[#A4ADBD]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#7DA7FF]" aria-hidden="true" />
                          {intg}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Workflows + Related Verified Case Studies */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#263248] pt-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA7FF]">
                Core Product Workflows
              </p>
              <ol className="mt-3 space-y-2.5">
                {activeIndustry.workflows.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-[#A4ADBD]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#263248] bg-[#101A33] font-mono text-[10px] font-semibold text-[#7DA7FF]">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed text-[#F5F7FA]/90">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="min-w-0 lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#263248] bg-[#0B0E14]/80 p-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA7FF]">
                  Related Verified Experience
                </p>
                {relatedStudies.length > 0 ? (
                  <div className="mt-3 space-y-2.5">
                    {relatedStudies.map((study) => (
                      <button
                        key={study.id}
                        type="button"
                        onClick={() => openCaseStudyAndScroll(study.id)}
                        className="w-full flex items-center justify-between gap-3 rounded-lg border border-[#263248] bg-[#151B27] p-3 text-left hover:border-[#0A4BF1] transition-colors"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#F5F7FA]">
                            {study.title}
                          </p>
                          <p className="text-xs text-[#A4ADBD]">{study.engagementType}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7DA7FF]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="mt-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#A4ADBD] leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7DA7FF]" aria-hidden="true" />
                    <p>
                      This scenario is an illustrative product architecture showing how I structure{' '}
                      <span className="text-[#F5F7FA]">{activeIndustry.name}</span> builds from
                      mobile UI through backend APIs and cloud release.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 border-t border-[#263248] pt-4 flex items-center justify-between gap-3">
                <span className="text-xs text-[#A4ADBD]">
                  Need this tailored to your workflows?
                </span>
                <button
                  type="button"
                  onClick={() => prefillInquiryAndScroll(activeIndustry.name)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#7DA7FF] hover:text-[#F5F7FA] transition-colors"
                >
                  Start {activeIndustry.shortLabel} Inquiry
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
