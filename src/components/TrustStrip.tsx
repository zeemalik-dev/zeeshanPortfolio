import { trustCredentials } from '@/data/site';

export default function TrustStrip() {
  return (
    <section
      aria-label="Verified credentials and positioning"
      className="border-y border-[#263248] bg-[#101A33]/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 divide-y divide-[#263248] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {trustCredentials.map((item) => (
            <div key={item.label} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA7FF]">
                {item.label}
              </p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-[#F5F7FA]">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-[#A4ADBD] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
