// src/components/Socials.tsx
'use client';

import { socialLinks } from "@/data/socials";

export default function Socials() {

  const getBrandStyles = (name: string) => {
    const platform = name.toLowerCase();

    switch (platform) {
      case 'linkedin':
        return 'hover:bg-[#0077b5] hover:border-[#0077b5]'; // LinkedIn Blue
      case 'github':
        return 'hover:bg-[#333333] hover:border-[#333333]'; // GitHub Dark
      case 'twitter':
      case 'x':
        return 'hover:bg-black hover:border-black'; // X Black
      case 'instagram':
        // Instagram Gradient
        return 'hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:border-transparent';
      case 'whatsapp':
        return 'hover:bg-[#25d366] hover:border-[#25d366]'; // Official WhatsApp Green
      default:
        return 'hover:bg-primary hover:border-primary';
    }
  };

  return (
    <div className="flex flex-wrap items-center mt-6">
      <ul className="list-none flex flex-wrap items-center gap-3">
        {socialLinks.map((link, index) => {
          const hoverStyles = getBrandStyles(link.name || '');

          return (
            <li key={index}>
              <a
                href={link.url}
                aria-label={link.name}
                target="_blank"
                rel="noopener noreferrer"
                // STYLE NOTES:
                // 1. Base: bg-secondary/80 (Grayish) matches your theme.
                // 2. Icon: text-muted-foreground (Dark Gray) by default.
                // 3. Hover: Turns White text + Brand Background Color.
                className={`
                  w-11 h-11 flex items-center justify-center rounded-full
                  bg-secondary/80 border border-border text-muted-foreground
                  transition-all duration-300 ease-out
                  hover:scale-110 hover:-translate-y-1 hover:text-white hover:shadow-lg
                  ${hoverStyles}
                `}
              >
                {/* React Icons accepts size prop directly */}
                <link.icon size={20} />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}