export interface EcosystemLayer {
  id: string;
  layerOrder: string;
  title: string;
  subtitle: string;
  businessRole: string;
  nodes: {
    id: string;
    name: string;
    category: string;
    summary: string;
    stack: string[];
    connectsTo: string;
  }[];
}

export const ecosystemLayers: EcosystemLayer[] = [
  {
    id: 'client-surfaces',
    layerOrder: '01 / CLIENT TOUCHPOINTS',
    title: 'Customer & Operator Interfaces',
    subtitle: 'What your users, team members, and admins interact with daily',
    businessRole:
      'Every touchpoint shares consistent brand rules, predictable state management, and fast native or web ergonomics—so mobile users and back-office operators stay in sync.',
    nodes: [
      {
        id: 'ios-android',
        name: 'iOS & Android Apps',
        category: 'Mobile Engineering',
        summary:
          'Single-codebase or native mobile apps built for App Store and Google Play approval, offline resilience, push notifications, maps, and payments.',
        stack: ['Flutter', 'Dart', 'BLoC / Riverpod', 'FlutterFlow'],
        connectsTo: 'REST / GraphQL API Gateway & Realtime Streams',
      },
      {
        id: 'web-app',
        name: 'Customer Web & SaaS App',
        category: 'Web Engineering',
        summary:
          'SEO-ready, high-conversion web platforms, client portals, and multi-tenant SaaS workspaces engineered for speed and clarity.',
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        connectsTo: 'SSR / API Layer & Authenticated Sessions',
      },
      {
        id: 'admin-dashboard',
        name: 'Operations & Admin Console',
        category: 'Internal Control',
        summary:
          'Role-based command centers for managing users, approvals, pricing, bookings, disputes, and live operational metrics.',
        stack: ['Next.js', 'Role-Based Access', 'Data Tables & Audit Views'],
        connectsTo: 'Admin Endpoints & Permission Policies',
      },
    ],
  },
  {
    id: 'core-backend',
    layerOrder: '02 / APPLICATION CORE',
    title: 'APIs, Data & Authentication Spine',
    subtitle: 'The business logic, security boundaries, and single source of truth',
    businessRole:
      'Business rules live on the server—preventing client tampering, keeping mobile and web data identical, and letting your product scale cleanly.',
    nodes: [
      {
        id: 'api-layer',
        name: 'Backend Services & APIs',
        category: 'Core Logic',
        summary:
          'Cleanly versioned REST and GraphQL services, webhooks, background workers, and real-time WebSocket channels.',
        stack: ['Node.js', 'NestJS', 'Express.js', 'Laravel', 'REST & GraphQL'],
        connectsTo: 'PostgreSQL / MongoDB & Third-Party Webhooks',
      },
      {
        id: 'database',
        name: 'Databases & Realtime Sync',
        category: 'Data Layer',
        summary:
          'Relational integrity for orders and ledgers alongside real-time document sync for chats, tracking, and live status.',
        stack: ['PostgreSQL', 'MongoDB', 'Supabase', 'Cloud Firestore'],
        connectsTo: 'API Services & Local Offline Cache',
      },
      {
        id: 'auth-security',
        name: 'Authentication & Permissions',
        category: 'Access Control',
        summary:
          'Multi-role identity across customers, vendors, drivers, and admins using JWT, OAuth, biometrics, and scoped access policies.',
        stack: ['Firebase Auth', 'Supabase Auth', 'JWT / OAuth', 'RBAC'],
        connectsTo: 'Every Mobile, Web & Admin Surface',
      },
    ],
  },
  {
    id: 'integrations-cloud',
    layerOrder: '03 / GROWTH & INFRASTRUCTURE',
    title: 'Payments, AI, Cloud & Release',
    subtitle: 'Revenue rails, intelligent automation, hosting & store deployment',
    businessRole:
      'A product is only valuable when it runs reliably in production—processing payments, sending alerts, automating work, and shipping updates safely.',
    nodes: [
      {
        id: 'payments-comms',
        name: 'Payments, Maps & Realtime Media',
        category: 'Integrations',
        summary:
          'Production integrations for global billing, subscriptions, live GPS routing, push messaging, and audio/video rooms.',
        stack: ['Stripe', 'RevenueCat & IAP', 'Google Maps', 'FCM / OneSignal', 'LiveKit / Agora'],
        connectsTo: 'Backend Webhooks & Native SDK Bridges',
      },
      {
        id: 'ai-services',
        name: 'AI & Workflow Automation',
        category: 'Intelligent Systems',
        summary:
          'Voice and text assistants, smart search, and automated triage wired directly into your operational database with human oversight.',
        stack: ['OpenAI', 'Gemini', 'Claude', 'Vapi Voice AI'],
        connectsTo: 'Orchestration Endpoints & Audit Logs',
      },
      {
        id: 'cloud-devops',
        name: 'Cloud, CI/CD & Store Launch',
        category: 'Infrastructure',
        summary:
          'Containerized cloud hosting, CDN/edge security, automated pipelines, App Store / Play Store submission, and production monitoring.',
        stack: ['AWS', 'Vercel', 'Cloudflare', 'CI/CD', 'App Store & Play Console'],
        connectsTo: 'Staging, Production & Crash Telemetry',
      },
    ],
  },
];
