import { capabilityGroups } from '@/data/capabilities';
import Reveal from './Reveal';

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative border-b border-[#263248] bg-[#0B0E14] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7DA7FF]">
              Technical Capabilities
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.75rem]">
              Engineering Depth Focused on Business Outcomes
            </h2>
            <p className="text-base leading-relaxed text-[#A4ADBD] sm:text-lg">
              Technology choices exist to serve reliability, launch speed, and long-term
              maintainability—not buzzwords.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilityGroups.map((group, idx) => (
            <Reveal
              key={group.id}
              delayMs={(idx % 3) * 70}
              className={idx === capabilityGroups.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''}
            >
              <div className="h-full rounded-2xl border border-[#263248] bg-[#151B27] p-6 flex flex-col justify-between hover:border-[#245BDB]/70 transition-colors">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA7FF]">
                    0{idx + 1} / Capability
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-[#F5F7FA]">{group.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A4ADBD]">
                  {group.businessOutcome}
                </p>
              </div>

              <div className="mt-5 border-t border-[#263248] pt-4 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#263248] bg-[#0B0E14] px-2.5 py-1 font-mono text-xs text-[#F5F7FA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
