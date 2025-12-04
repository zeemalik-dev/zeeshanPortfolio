// Socials.tsx
import { socialLinks } from "@/data/socials";

export default function Socials() {
  return (
    <div className="flex flex-wrap items-center mt-6">
      <ul className="list-none flex flex-wrap items-center gap-3">
        {socialLinks.map((link, index) => (
          <li key={index}>
            <a
              href={link.url}
              aria-label={link.name}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-11 h-11 flex items-center justify-center text-[1.8rem] text-[#00ffff] bg-[#09011b] rounded-full transition-all duration-200 hover:text-white hover:bg-[#0685da] ${link.class}`}
            >
              <link.icon />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}