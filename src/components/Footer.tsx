'use client';

import { Mail, MapPin, Phone, ChevronRight, Heart } from 'lucide-react';
import Socials from './Socials';

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t border-border mt-20 pt-16 pb-8">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">

        {/* TOP SECTION: Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">

          {/* COLUMN 1: Brand & Intro */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              MD Zeeshan's Portfolio
            </h3>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Thanks for stopping by! I'm dedicated to building seamless web experiences.
              Let's build something amazing together.
            </p>
            <div className="pt-2 font-medium text-foreground">
              Keep Growing 🚀
            </div>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['home', 'about', 'skills', 'education', 'experience'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link}`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
                  >
                    <ChevronRight size={16} className="text-primary/50 group-hover:translate-x-1 transition-transform" />
                    <span className="capitalize">{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-6">Contact Info</h3>
            {/* Semantic <address> tag helps SEO understand this is contact data */}
            <address className="not-italic space-y-4">
              <a
                href="tel:+923097325208"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <div className="p-2 bg-primary/10 rounded-full text-primary">
                  <Phone size={18} />
                </div>
                +92 309 732 5208
              </a>

              <a
                href="mailto:zeemalik0110@gmail.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <div className="p-2 bg-primary/10 rounded-full text-primary">
                  <Mail size={18} />
                </div>
                zeemalik0110@gmail.com
              </a>

              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="p-2 bg-primary/10 rounded-full text-primary">
                  <MapPin size={18} />
                </div>
                Lahore, Pakistan
              </div>
            </address>

            <div className="mt-6">
              <Socials />
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: Copyright & Credits */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Muhammad Zeeshan Aslam. All rights reserved.</p>

          <p className="flex items-center gap-1.5">
            Designed with <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" /> by
            <a
              href="https://marslanmustafa.com"
              target="_blank"
              rel="noopener noreferrer"
              // SEO BOOST: Title tag gives context to search engines about the destination
              title="Muhammad Arslan - Full Stack Web Developer & UI/UX Designer"
              className="font-medium text-foreground hover:text-primary hover:underline underline-offset-4 transition-colors"
            >
              Muhammad Arslan
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;