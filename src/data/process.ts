export interface ProcessStage {
  number: string;
  title: string;
  phaseLabel: string;
  summary: string;
  clientReceives: string[];
}

export const processStages: ProcessStage[] = [
  {
    number: '01',
    title: 'Discovery & Requirements',
    phaseLabel: 'Clarity First',
    summary:
      'We break down your business model, user roles, operational bottlenecks, and revenue mechanics so we solve the real problem before writing code.',
    clientReceives: [
      'Defined user roles & core feature scope',
      'Clear MVP vs. Phase-2 boundary',
      'Identified third-party & compliance needs',
    ],
  },
  {
    number: '02',
    title: 'Product Strategy',
    phaseLabel: 'Roadmap & Risk Reduction',
    summary:
      'Features are prioritized around fastest path to market, realistic build milestones, and measurable user workflows.',
    clientReceives: [
      'Phased delivery roadmap & sprint plan',
      'Core user journeys mapped end-to-end',
      'Aligned timeline & launch priorities',
    ],
  },
  {
    number: '03',
    title: 'Technical Architecture',
    phaseLabel: 'System Foundation',
    summary:
      'I design the database schema, API contracts, state management patterns, authentication boundaries, and cloud stack so the product won’t hit a wall later.',
    clientReceives: [
      'Database & API contract blueprint',
      'Mobile, web & backend stack selection',
      'Scalable environment & security structure',
    ],
  },
  {
    number: '04',
    title: 'UI/UX Design',
    phaseLabel: 'Usable Interfaces',
    summary:
      'Clean, conversion-focused interfaces tailored for real thumbs on mobile and clear decision-making on web dashboards.',
    clientReceives: [
      'Interactive screen flows & design system',
      'Mobile-first & desktop-ready layouts',
      'Approved visual direction before build',
    ],
  },
  {
    number: '05',
    title: 'Development',
    phaseLabel: 'Core Engineering',
    summary:
      'Full-stack implementation across iOS, Android, web dashboards, and backend services using clean architecture and maintainable code standards.',
    clientReceives: [
      'Weekly progress builds & repository commits',
      'Cleanly structured mobile & web apps',
      'Typed backend services & database migrations',
    ],
  },
  {
    number: '06',
    title: 'Integration',
    phaseLabel: 'Connected Ecosystem',
    summary:
      'Connecting Stripe/IAP payments, Google Maps, push notifications, real-time sockets, video/voice SDKs, and AI workflows into one cohesive product.',
    clientReceives: [
      'End-to-end payment & webhook flows',
      'Push alerts, maps & realtime sync',
      'Tested third-party API error handling',
    ],
  },
  {
    number: '07',
    title: 'Testing & Quality Assurance',
    phaseLabel: 'Reliability Gate',
    summary:
      'Verifying edge cases, offline/slow-network behavior, payment callbacks, responsive viewports, and store guideline compliance across real devices.',
    clientReceives: [
      'Device & responsive viewport verification',
      'API error & edge-case hardening',
      'App Store & Google Play readiness check',
    ],
  },
  {
    number: '08',
    title: 'Staging & Client Review',
    phaseLabel: 'Hands-On Validation',
    summary:
      'You test the complete product in a live staging environment—TestFlight, internal Android tracks, and preview URLs—before public release.',
    clientReceives: [
      'TestFlight & Play Internal Testing builds',
      'Live web & admin staging environment',
      'Structured feedback & polish cycle',
    ],
  },
  {
    number: '09',
    title: 'Production Deployment',
    phaseLabel: 'Controlled Launch',
    summary:
      'Publishing to Apple App Store, Google Play Store, and production cloud infrastructure with SSL, environment isolation, and error monitoring.',
    clientReceives: [
      'App Store & Play Store release submission',
      'Production cloud, DNS & SSL configuration',
      'Live monitoring & release handover docs',
    ],
  },
  {
    number: '10',
    title: 'Launch & Continuous Improvement',
    phaseLabel: 'Post-Launch Growth',
    summary:
      'Monitoring real user behavior, resolving post-launch feedback quickly, and shipping v1.1+ enhancements as your business grows.',
    clientReceives: [
      'Post-launch stability & telemetry monitoring',
      'Prioritized iteration & feature updates',
      'Long-term technical partnership option',
    ],
  },
];
