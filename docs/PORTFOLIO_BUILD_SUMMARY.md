# Zeeshan Malik — Portfolio Rebuild Documentation

**Owner:** Zeeshan Malik (`Muhammad Zeeshan Aslam` on formal resume/legal documents)  
**Positioning:** Senior Mobile & Full-Stack Product Engineer · Founder, DivineeSoft Technologies  
**Experience Statement:** 5+ Years Hands-On Product Engineering · 7+ Years in Software Industry  
**Design System:** Obsidian × Electric Cobalt (`#0B0E14`, `#101A33`, `#151B27`, `#263248`, `#0A4BF1`, `#245BDB`, `#7DA7FF`, `#F5F7FA`, `#A4ADBD`)  
**Stack:** Next.js 16.1.6 · React 19.2.0 · TypeScript 5 · Tailwind CSS 4

---

## 1. What Was Changed & Rebuilt

The previous portfolio was a light-mode developer resume template (`src/app/page.tsx` marked `'use client'`, global `tsParticles`, `ScrollReveal`, `Typed.js`, `VanillaTilt`, FontAwesome tags, and unverified external Google Drive project cards).

This rebuild transforms the site into a custom dark editorial product-engineering showcase:

1. **Design System & Typography (`src/app/globals.css`, `src/app/layout.tsx`)**
   - Full **Obsidian × Electric Cobalt** palette across every section, form, card, and modal.
   - Local Next.js font optimization (`Geist`, `Geist_Mono`, and `Plus_Jakarta_Sans`).
   - Removed heavy global runtime bloat (`@tsparticles/react`, `@tsparticles/slim`, `scrollreveal`, `typed.js`, `vanilla-tilt`, `@fortawesome/fontawesome-free`).
   - Added a zero-dependency CSS + `IntersectionObserver` motion system with staged hero entrances, panel-swap transitions, ecosystem signal/data-flow indicators, scroll-synced process progress, and full `prefers-reduced-motion` support.

2. **Page Architecture (`src/app/page.tsx`)**
   - Converted `src/app/page.tsx` to a Server Component wrapping interactive client islands inside `InquiryProvider`.
   - **Navigation (`src/components/Navbar.tsx`)**: Sticky obsidian header (`Work`, `Industries`, `Process`, `About`, `Book a Call`) with scroll-spy active state and accessible mobile drawer.
   - **Hero (`src/components/Hero.tsx`)**: Editorial Split layout featuring Zeeshan's updated portrait (`public/assets/images/zeeshan-portrait.jpg`), outcome-focused headline, dual CTAs (`Discuss Your Product`, `Explore My Work`), verified credibility bar, and Connected Product Stack blueprint.
   - **Trust Strip (`src/components/TrustStrip.tsx`)**: 4-column verified leadership, experience, flagship ecosystem, and delivery scope bar.
   - **Interactive Industry Explorer (`src/components/IndustryExplorer.tsx`, `src/data/industries.ts`)**: Searchable 17-industry product configurator covering Healthcare, Fintech, E-commerce, Restaurant & Food Delivery, Barbershop & Beauty, Gaming, Maps & Location Services, SOS & Emergency Applications, Government & Public Sector, Education, Fitness & Wellness, Social & Community, Logistics, Transportation, Marketplace, POS Systems, and AI & Automation. Dynamically updates business problem, digital solution, mobile screen preview, web/admin dashboard modules, backend integrations, workflows, related verified case studies, and pre-fills the contact form industry.
   - **Product Ecosystem (`src/components/ProductEcosystem.tsx`, `src/data/ecosystem.ts`)**: Interactive 3-layer architecture explorer (`Client Touchpoints` ↔ `Application Core` ↔ `Growth & Infrastructure`) with clickable nodes and live inspector panel.
   - **Complete Development Journey (`src/components/ProcessJourney.tsx`, `src/data/process.ts`)**: 10-stage scroll-linked roadmap (`01 Discovery & Requirements` → `10 Launch & Continuous Improvement`) explaining concrete client deliverables at each stage.
   - **Selected Case Studies (`src/components/CaseStudies.tsx`, `src/data/caseStudies.ts`)**: Editorial split layouts for flagship projects (`BarberzHub & BarberzLink`, `Spot Brighton`, `PetroQwiq`) plus filterable cards (`Bhai Chara`, `United Proposal`, `AI Dispatching & Voice Automation`, `Fec School`, `WILAN Learn`, `Escroc`) and an interactive Case Study Modal detailing Context, Problem, Solution, Exact Role, Architecture, Features, Integrations, Verified Outcomes, and Confidentiality notes.
   - **Technical Capabilities (`src/components/Capabilities.tsx`, `src/data/capabilities.ts`)**: 7 business-outcome-oriented engineering pillars.
   - **About & Leadership (`src/components/About.tsx`, `src/data/experience.ts`)**: Human-centered biography, working relationship principles, formal resume PDF link, DivineeSoft Technologies link, and verified career timeline.
   - **Contact & Conversion (`src/components/Contact.tsx`, `src/app/api/contact/route.ts`)**: Validated multi-field project inquiry form (auto-populated from Industry Explorer), honeypot spam protection, Gmail SMTP delivery (`replyTo` fixed), and direct WhatsApp/Email discovery links.
   - **Footer (`src/components/Footer.tsx`)**: Clean Zeeshan Malik / DivineeSoft Technologies ownership, quick links, and verified social profiles.

3. **Technical SEO & Bugs Fixed**
   - Added canonical metadata, Open Graph & Twitter card metadata, `src/app/sitemap.ts`, `src/app/robots.ts`, and verified `Person` + `ProfessionalService` JSON-LD in `src/app/layout.tsx`.
   - Fixed the `united-proposal3.png` missing image reference, removed swapped/unverified Play Store links from the legacy `MoreProjects.tsx`, removed stray placeholder text in the legacy `PhoneCard.tsx`, and fixed `nodemailer` `from`/`replyTo` headers in `src/app/api/contact/route.ts`.

---

## 2. File Structure

```text
src/
├── app/
│   ├── api/contact/route.ts    # Validated Gmail SMTP inquiry handler
│   ├── globals.css             # Obsidian x Electric Cobalt tokens & motion keyframes
│   ├── layout.tsx              # Fonts, SEO metadata, JSON-LD, Navbar & Footer
│   ├── page.tsx                # Server-rendered main landing composition
│   ├── robots.ts               # Robots.txt route
│   └── sitemap.ts              # Dynamic sitemap.xml route
├── components/
│   ├── About.tsx
│   ├── Capabilities.tsx
│   ├── CaseStudies.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── IndustryExplorer.tsx
│   ├── InquiryContext.tsx
│   ├── Navbar.tsx
│   ├── ProcessJourney.tsx
│   ├── ProductEcosystem.tsx
│   ├── Reveal.tsx
│   ├── Socials.tsx
│   └── TrustStrip.tsx
└── data/
    ├── capabilities.ts
    ├── caseStudies.ts
    ├── ecosystem.ts
    ├── experience.ts
    ├── industries.ts
    ├── process.ts
    ├── site.ts
    └── socials.ts
```

---

## 3. Environment Variables & Deployment

Configure these variables in `.env.local` (for local testing) and in your Vercel Project Settings (for production):

- `GMAIL_USER` — Gmail address used to authenticate Nodemailer and receive contact inquiries.
- `GMAIL_PASS` — Gmail App Password for `GMAIL_USER`.
- `NEXT_PUBLIC_SITE_URL` — Production canonical URL (e.g., `https://zeeshanmalik.dev` or `https://md-zeeshan-aslam.vercel.app`).

### Local Verification Commands

```bash
npm install
npx tsc --noEmit
npm run lint
npm run build
```

---

## 4. Remaining Optional Content Updates

- **Calendar Booking Link:** Currently "Schedule a Discovery Call" routes to WhatsApp (`wa.me/923097325208`). Replace `whatsappUrl` or add a `bookingUrl` in `src/data/site.ts` if you adopt Cal.com or Calendly.
- **Additional Screenshots:** `BarberzHub`, `PetroQwiq`, `AI Dispatching`, `WILAN Learn`, and `Escroc` currently show clearly labeled architectural previews. Dropping verified app screenshots into `public/assets/images/` and adding their paths to `screenshots` in `src/data/caseStudies.ts` will automatically render the interactive device carousel for them.
- **Client Testimonials & Metrics:** None were invented; add only client-approved quotes or verified metrics in the future.
