'use client';

import { socialLinks } from '@/data/socials';

export default function Socials() {
  return (
    <ul className="flex flex-wrap items-center gap-2.5">
      {socialLinks.map((link) => {
        const Icon = link.icon;
        return (
          <li key={link.name}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              title={link.name}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#263248] bg-[#0B0E14] text-[#A4ADBD] hover:border-[#0A4BF1] hover:bg-[#101A33] hover:text-[#F5F7FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB]"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
