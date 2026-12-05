export interface CapabilityGroup {
  id: string;
  title: string;
  businessOutcome: string;
  items: string[];
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'mobile',
    title: 'Mobile Engineering',
    businessOutcome:
      'Ship polished iOS and Android apps from a unified engineering workflow—cutting launch time without sacrificing native responsiveness or store approval.',
    items: ['Flutter', 'Dart', 'iOS', 'Android', 'FlutterFlow', 'Firebase', 'Supabase'],
  },
  {
    id: 'web-saas',
    title: 'Web & SaaS Engineering',
    businessOutcome:
      'Build SEO-ready marketing surfaces, customer portals, and multi-tenant admin dashboards that keep back-office teams fast and organized.',
    items: ['Next.js', 'React', 'Node.js', 'NestJS', 'Express.js', 'Laravel', 'TypeScript'],
  },
  {
    id: 'backend',
    title: 'Backend & Architecture',
    businessOutcome:
      'Design reliable APIs and relational or real-time data models so business logic stays secure, auditable, and ready for scale.',
    items: [
      'REST APIs',
      'GraphQL',
      'MongoDB',
      'PostgreSQL',
      'Firebase',
      'Supabase',
      'Scalable Application Architecture',
    ],
  },
  {
    id: 'state-quality',
    title: 'State Management & Engineering Practices',
    businessOutcome:
      'Keep complex multi-screen apps predictable, testable, and easy for future engineers to extend without fragile regressions.',
    items: ['BLoC', 'Cubit', 'Riverpod', 'Provider', 'Clean Architecture', 'MVVM'],
  },
  {
    id: 'integrations',
    title: 'Payments, Maps & Real-Time Integrations',
    businessOutcome:
      'Monetize reliably, guide users geographically, and power live calls or instant notifications without reinventing core infrastructure.',
    items: [
      'Stripe',
      'RevenueCat',
      'In-App Purchases',
      'Google Maps',
      'Firebase Cloud Messaging',
      'OneSignal',
      'LiveKit',
      'Agora',
    ],
  },
  {
    id: 'ai',
    title: 'AI Engineering & Automation',
    businessOutcome:
      'Embed practical AI assistants, voice dispatch, and semantic search directly into real operational workflows with strict guardrails.',
    items: [
      'OpenAI',
      'Gemini',
      'Claude',
      'AI-Powered Assistants',
      'Intelligent Search',
      'AI Integrations',
      'Workflow Automation',
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment & Infrastructure',
    businessOutcome:
      'Deliver zero-surprise releases from CI/CD pipelines through Apple App Store, Google Play, and monitored cloud production.',
    items: [
      'AWS',
      'Vercel',
      'Cloudflare',
      'CI/CD',
      'App Store Deployment',
      'Google Play Deployment',
      'Production Monitoring',
    ],
  },
];
