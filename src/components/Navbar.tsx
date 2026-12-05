'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/data/site';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = siteConfig.navLinks.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isScrolled || isMenuOpen
          ? 'bg-[#0B0E14]/90 backdrop-blur-md border-b border-[#263248]'
          : 'bg-[#0B0E14]/50 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB] rounded-lg px-1 py-1"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#263248] bg-[#101A33] font-mono text-xs font-semibold tracking-wider text-[#7DA7FF] group-hover:border-[#0A4BF1] transition-colors">
              ZM
            </span>
            <span className="flex flex-col">
              <span className="text-sm sm:text-base font-semibold tracking-tight text-[#F5F7FA] leading-none">
                {siteConfig.brandName}
              </span>
              <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A4ADBD] mt-1">
                Product Engineer
              </span>
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
            {siteConfig.navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB] ${
                    isActive
                      ? 'bg-[#101A33] text-[#F5F7FA] border border-[#263248]'
                      : 'text-[#A4ADBD] hover:text-[#F5F7FA] hover:bg-[#151B27]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 rounded-lg bg-[#0A4BF1] px-4 py-2 text-sm font-semibold text-[#F5F7FA] hover:bg-[#245BDB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA7FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0E14]"
            >
              Book a Call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#263248] bg-[#151B27] text-[#F5F7FA] hover:border-[#245BDB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB]"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#263248] bg-[#0B0E14]/98 backdrop-blur-lg px-4 pt-3 pb-6"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {siteConfig.navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#101A33] text-[#F5F7FA] border border-[#263248]'
                      : 'text-[#A4ADBD] hover:bg-[#151B27] hover:text-[#F5F7FA]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A4BF1] px-4 py-3.5 text-base font-semibold text-[#F5F7FA] hover:bg-[#245BDB] transition-colors"
            >
              Book a Call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
