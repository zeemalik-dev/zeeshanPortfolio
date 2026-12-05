export const siteConfig = {
  brandName: 'Zeeshan Malik',
  legalName: 'Muhammad Zeeshan Aslam',
  primaryRole: 'Senior Mobile & Full-Stack Product Engineer',
  companyRole: 'Founder, DivineeSoft Technologies',
  positioningLine: 'SaaS, Mobile & AI Digital Product Partner',
  experienceHeadline: '5+ Years Hands-On Product Engineering · 7+ Years in Software Industry',
  location: 'Lahore, Pakistan · Serving Founders Globally (US, UK, EU & Middle East)',
  email: 'zeemalik0110@gmail.com',
  phoneDisplay: '+92 309 732 5208',
  whatsappUrl: 'https://wa.me/923097325208?text=Hi%20Zeeshan%2C%20I%27d%20like%20to%20discuss%20building%20a%20digital%20product.',
  linkedinUrl: 'https://www.linkedin.com/in/md-zeeshan-aslam-0749a7252/',
  githubUrl: 'https://github.com/zeemalik-dev',
  companyUrl: 'https://divineesoft.com',
  resumePath: '/assets/resume_muhammad_zeeshan_aslam.pdf',
  portraitPath: '/assets/images/zeeshan-portrait.jpg',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://md-zeeshan-aslam.vercel.app',
  navLinks: [
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'industries', label: 'Industries', href: '#industries' },
    { id: 'process', label: 'Process', href: '#process' },
    { id: 'about', label: 'About', href: '#about' },
  ],
} as const;

export const trustCredentials = [
  {
    label: 'Leadership',
    value: 'Founder, DivineeSoft Technologies',
    detail: 'Leading end-to-end mobile, web & AI product delivery',
  },
  {
    label: 'Experience',
    value: '5+ Yrs Product · 7+ Yrs Industry',
    detail: 'Production iOS, Android, SaaS & API engineering',
  },
  {
    label: 'Flagship Ecosystem',
    value: 'BarberzHub & BarberzLink',
    detail: 'Multi-platform industry network & SaaS architecture',
  },
  {
    label: 'Delivery Scope',
    value: 'Discovery to App Store Launch',
    detail: 'Architecture, UI/UX, full-stack build & release',
  },
] as const;

export const collaborationPrinciples = [
  {
    title: 'Product Thinking Before Code',
    description:
      'Every technical decision starts with your business model, user onboarding flow, and launch timeline—avoiding over-engineered features that slow down time-to-market.',
  },
  {
    title: 'Single Point of Technical Ownership',
    description:
      'Instead of coordinating separate iOS, Android, backend, and deployment freelancers, you work with an engineer who owns how every layer fits together.',
  },
  {
    title: 'Weekly Staging & Transparent Milestones',
    description:
      'You test real builds on TestFlight, internal Android tracks, and staging URLs throughout development—never waiting months for a big reveal.',
  },
  {
    title: 'Maintainable Production Standards',
    description:
      'Clean architecture, typed contracts, environment isolation, and store-compliant releases mean your product can scale or hand off cleanly at any stage.',
  },
] as const;
