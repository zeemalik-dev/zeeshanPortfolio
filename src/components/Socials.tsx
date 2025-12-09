// src/components/Socials.tsx
'use client';

import { socialLinks } from "@/data/socials";
import Image from "next/image";

export default function Socials() {

  const getBrandStyles = (name: string) => {
    const platform = name.toLowerCase();

    switch (platform) {
      case 'linkedin':
        return 'hover:bg-[#0077b5] hover:border-[#0077b5]'; // LinkedIn Blue
      case 'github':
        return 'hover:bg-[#333333] hover:border-[#333333]'; // GitHub Dark
      case 'facebook':
        return 'hover:bg-[#1877F2] hover:border-[#1877F2]'; // Facebook Blue
      case 'instagram':
        return 'hover:bg-[#E4405F] hover:border-[#E4405F]'; // Instagram Pinkish
      case 'whatsapp':
        return 'hover:bg-[#25d366] hover:border-[#25d366]'; // WhatsApp Green
      case 'fiverr':
        return 'hover:bg-[#1DBF73] hover:border-[#1DBF73]'; // Fiverr Green
      case 'upwork':
        return 'hover:bg-[#6FDA44] hover:border-[#6FDA44]'; // Upwork Green
      case 'kwork':
        return 'hover:bg-[#FFA800] hover:border-[#FFA800]'; // Kwork Orange
      case 'twitter':
      case 'x':
        return 'hover:bg-black hover:border-black'; // X Black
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
                {/* Check if icon is string (image path) or component */}
                {typeof link.icon === 'string' ? (
                  <div className="relative size-7">
                    <Image
                      src={link.icon}
                      alt={link.name}
                      fill
                      className="object-contain filter brightness-0 opacity-60 transition-all duration-300 hover:brightness-100 hover:opacity-100 invert-0 dark:invert"
                    />
                  </div>
                ) : (
                  <link.icon size={20} />
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}