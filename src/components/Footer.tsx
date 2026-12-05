import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '@/data/site';
import Socials from './Socials';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#263248] bg-[#0B0E14] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#263248] bg-[#101A33] font-mono text-xs font-semibold text-[#7DA7FF]">
                ZM
              </span>
              <div>
                <p className="text-base font-bold text-[#F5F7FA]">{siteConfig.brandName}</p>
                <p className="text-xs text-[#A4ADBD]">{siteConfig.primaryRole}</p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#A4ADBD]">
              Partnering with founders and businesses to design, engineer, and launch
              production-ready mobile apps, SaaS platforms, and AI-enabled systems.
            </p>
            <div className="pt-1">
              <Socials />
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA7FF]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Selected Case Studies', href: '#work' },
                { label: 'Industry Explorer', href: '#industries' },
                { label: 'Product Ecosystem', href: '#ecosystem' },
                { label: 'Development Process', href: '#process' },
                { label: 'About & Leadership', href: '#about' },
                { label: 'Start a Project', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#A4ADBD] hover:text-[#F5F7FA] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Company */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA7FF]">
              Contact &amp; Practice
            </p>
            <div className="mt-4 space-y-3 text-sm text-[#A4ADBD]">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 hover:text-[#F5F7FA] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#7DA7FF]" aria-hidden="true" />
                {siteConfig.email}
              </a>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#7DA7FF]" aria-hidden="true" />
                {siteConfig.location}
              </p>
              <a
                href={siteConfig.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#7DA7FF] hover:text-[#F5F7FA] transition-colors"
              >
                DivineeSoft Technologies
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#263248] pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#7C879C]">
          <p>
            © {currentYear} {siteConfig.brandName} ({siteConfig.legalName}). All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
