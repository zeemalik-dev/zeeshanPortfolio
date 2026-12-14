export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  industry: string;
  industryId: string;
  flagship: boolean;
  engagementType: string;
  overview: string;
  businessProblem: string;
  productSolution: string;
  myRole: string;
  technicalArchitecture: string;
  techStack: string[];
  importantFeatures: string[];
  integrations: string[];
  screenshots: string[];
  landscapeScreenshots?: string[];
  showcasePosters?: string[];
  ratingBadge?: string;
  previewMockup?: {
    kind: 'mobile-saas' | 'dispatch-geo' | 'ai-workflow' | 'edtech' | 'fintech';
    caption: string;
    panels: { label: string; detail: string }[];
  };
  verifiedOutcomes: string[];
  links: { label: string; url: string }[];
  confidentialityNote?: string;
}

export const caseStudiesData: CaseStudy[] = [
  {
    id: 'barberzhub-link',
    title: 'BarberzHub',
    subtitle: 'Global barber industry career, shop discovery & booth-rental ecosystem',
    industry: 'Barbershop & Beauty / Marketplace',
    industryId: 'barbershop-beauty',
    flagship: true,
    engagementType: 'DivineeSoft Flagship Platform',
    overview:
      'A dedicated multi-platform ecosystem built under DivineeSoft Technologies connecting barbers, salon owners, cosmetology talent, and shops across job boards, booth rentals, and shop discovery.',
    businessProblem:
      'Barbershop owners struggled to recruit verified barbers or fill open chairs through noisy general job boards, while barbers lacked an industry-specific portfolio and opportunity hub.',
    productSolution:
      'Delivered synchronized web and mobile experiences tailored for shop owners and grooming professionals—combining profile portfolios, location-aware shop discovery, job/booth listings, and subscription tiers.',
    myRole:
      'Founder & Product Engineering Lead at DivineeSoft Technologies—driving product architecture, mobile application engineering, third-party billing/notification integrations, and App Store / Google Play release coordination.',
    technicalArchitecture:
      'Multi-role API backend supporting separate shop-owner and barber workflows, unified entitlement syncing between mobile In-App Purchases and web billing, and location-indexed discovery.',
    techStack: ['Flutter', 'Dart', 'Next.js', 'REST APIs', 'Clean Architecture', 'Push Notifications'],
    importantFeatures: [
      'BarberZ AI natural-language search across barbers, shops, jobs, schools, suppliers & events',
      'Multi-language localization with full RTL support (English, Arabic, Urdu, Italian, French, Malay, Chinese, Thai)',
      'Role-specific onboarding for barbers, students, shop owners, schools & equipment suppliers',
      'Job matching, bookings, real-time inbox messages, and career insights dashboard',
    ],
    integrations: ['BarberZ AI Search', 'Multi-Language i18n / RTL', 'Apple In-App Purchases', 'Google Play Billing', 'Google Maps / Location'],
    screenshots: [
      '/assets/images/projects/barberzhub/barberzhub-app-1.jpg',
      '/assets/images/projects/barberzhub/barberzhub-app-2.jpg',
      '/assets/images/projects/barberzhub/barberzhub-app-3.jpg',
      '/assets/images/projects/barberzhub/barberzhub-app-4.jpg',
    ],
    landscapeScreenshots: [
      '/assets/images/projects/barberzhub/barberzhub-showcase-1.jpg',
      '/assets/images/projects/barberzhub/barberzhub-showcase-2.jpg',
    ],
    showcasePosters: [
      '/assets/images/projects/barberzhub/barberzhub-poster-7.jpg',
      '/assets/images/projects/barberzhub/barberzhub-poster-4.jpg',
      '/assets/images/projects/barberzhub/barberzhub-poster-1.jpg',
      '/assets/images/projects/barberzhub/barberzhub-poster-5.jpg',
      '/assets/images/projects/barberzhub/barberzhub-poster-3.jpg',
      '/assets/images/projects/barberzhub/barberzhub-poster-2.jpg',
      '/assets/images/projects/barberzhub/barberzhub-poster-6.jpg',
    ],
    previewMockup: {
      kind: 'mobile-saas',
      caption: 'Architectural preview — client screenshots available on live platform',
      panels: [
        { label: 'Mobile App', detail: 'Barber portfolio, job discovery & direct applications' },
        { label: 'Web Platform', detail: 'Shop verification, chair listings & hiring pipeline' },
        { label: 'Billing & Auth', detail: 'Unified multi-role accounts & subscription tiers' },
      ],
    },
    verifiedOutcomes: [
      'Shipped publicly at barberzhub.com and on mobile app stores under DivineeSoft Technologies',
      'Expanded sister architecture into CosmoLink for the broader beauty & cosmetology sector',
    ],
    links: [{ label: 'Visit BarberzHub', url: 'https://barberzhub.com' }],
    confidentialityNote:
      'Internal production source code and private analytics remain proprietary to DivineeSoft Technologies.',
  },
  {
    id: 'spot-brighton',
    title: 'Spot Brighton',
    subtitle: 'Local event discovery, promoter directory & ticket management app',
    industry: 'Events & Community',
    industryId: 'social-community',
    flagship: true,
    engagementType: 'Client Mobile Product (Verified Screenshots)',
    overview:
      'A cross-platform event discovery and venue guide mobile application tailored for Brighton’s live music, promoter, and independent venue scene.',
    businessProblem:
      'Event-goers had to check scattered social pages to find upcoming gigs by local promoters and venues, with no central place to save events or track tickets.',
    productSolution:
      'Built a fast mobile guide allowing users to browse curated promoters, explore venues, save favorite events, and manage tickets backed by real-time cloud sync.',
    myRole:
      'Lead Mobile Developer—responsible for cross-platform UI implementation, authentication flows, real-time Firestore data modeling, and production polish.',
    technicalArchitecture:
      'FlutterFlow and Flutter mobile client backed by Firebase Authentication (Email + Google Sign-In) and Cloud Firestore for real-time event, promoter, and saved-list synchronization.',
    techStack: ['FlutterFlow', 'Flutter', 'Firebase Auth', 'Cloud Firestore', 'Google Sign-In'],
    importantFeatures: [
      'Curated promoter and venue directory with category filtering',
      'Save & favorite events with instant cloud sync across sessions',
      'Ticket management and event detail views',
      'Secure email and Google OAuth authentication',
    ],
    integrations: ['Firebase Authentication', 'Cloud Firestore', 'Google Sign-In'],
    screenshots: [
      '/assets/images/flutter-projects/Spot-Brighton-SS/spot-brighton1.jpg',
      '/assets/images/flutter-projects/Spot-Brighton-SS/spot-brighton2.jpg',
      '/assets/images/flutter-projects/Spot-Brighton-SS/spot-brighton3.jpg',
      '/assets/images/flutter-projects/Spot-Brighton-SS/spot-brighton4.jpg',
      '/assets/images/flutter-projects/Spot-Brighton-SS/spot-brighton5.jpg',
    ],
    verifiedOutcomes: [
      'Delivered complete cross-platform mobile build with real-time Firestore event & promoter directory',
      'Screenshots shown are direct captures from the implemented mobile application',
    ],
    links: [],
    confidentialityNote: 'Client backend console and private user records are omitted for client confidentiality.',
  },
  {
    id: 'petroqwiq',
    title: 'PetroQwiq',
    subtitle: 'On-demand fuel delivery, live tanker GPS & virtual fuel wallet platform',
    industry: 'Logistics / Maps & Location',
    industryId: 'logistics',
    flagship: true,
    engagementType: 'Multi-App Product Ecosystem (DivineeSoft)',
    overview:
      'An end-to-end on-demand fuel delivery ecosystem uniting customer ordering, driver tanker dispatch, virtual fuel balance management, and operational administration.',
    businessProblem:
      'Fleet operators and drivers needed a predictable way to order and track mobile fuel deliveries without phone-based dispatch confusion or paper fuel receipts.',
    productSolution:
      'Engineered a connected mobile and admin platform featuring live GPS tanker tracking, virtual fuel tank/wallet management, automated order routing, and digital receipts.',
    myRole:
      'Product & Mobile Engineering Lead—contributing across mobile application architecture, live Google Maps location workflows, and customer/driver order synchronization.',
    technicalArchitecture:
      'Multi-app architecture connecting Customer iOS/Android clients, Driver dispatch app, and Operations backend with real-time GPS updates and digital ledger receipts.',
    techStack: ['Flutter', 'iOS & Android', 'Google Maps SDK', 'REST APIs', 'Push Notifications'],
    importantFeatures: [
      'On-demand fuel ordering (500 to 6,000 liters) with scheduled and instant delivery',
      'Live GPS tanker tracking, distance & ETA readouts, and direct driver call/chat',
      'Virtual Fuel Tank / wallet balance management with one-tap replenish & delivery',
      'Digital delivery confirmation and separate customer & driver workflows',
    ],
    integrations: ['Google Maps SDK', 'Firebase Cloud Messaging', 'Payment & Wallet APIs'],
    screenshots: [],
    landscapeScreenshots: [
      '/assets/images/projects/petroqwiq/petroqwiq-hero.jpg',
    ],
    previewMockup: {
      kind: 'dispatch-geo',
      caption: 'Architectural preview — live platform available at petroqwiq.com',
      panels: [
        { label: 'Customer App', detail: 'Fuel ordering, virtual tank balance & digital receipts' },
        { label: 'Driver App', detail: 'Assigned delivery queue, live GPS & fill confirmation' },
        { label: 'Dispatch Core', detail: 'Geo-routing, status webhooks & order reconciliation' },
      ],
    },
    verifiedOutcomes: [
      'Delivered production ecosystem publicly referenced at petroqwiq.com',
      'Unified customer, driver, and virtual-tank workflows into one connected system',
    ],
    links: [{ label: 'Visit PetroQwiq', url: 'https://petroqwiq.com' }],
    confidentialityNote: 'Client operations portal and fleet credentials are confidential.',
  },
  {
    id: 'bhai-chara',
    title: 'Bhai Chara',
    subtitle: 'Community-first commerce & charitable donation mobile application',
    industry: 'E-commerce / Social & Community',
    industryId: 'ecommerce',
    flagship: false,
    engagementType: 'Mobile Application (Verified Screenshots)',
    overview:
      'A mobile marketplace and community platform combining e-commerce browsing with structured charitable donation workflows in a single mobile experience.',
    businessProblem:
      'Community members wanted a trustworthy mobile space to buy, contribute, and support local causes without switching between disconnected payment and social apps.',
    productSolution:
      'Built a Flutter and Firebase mobile application supporting product listings, user accounts, donation flows, and real-time community updates.',
    myRole:
      'Mobile Application Developer—owning UI implementation, Firebase integration, product/donation state flows, and cross-platform testing.',
    technicalArchitecture:
      'Flutter client with Provider/MVC structure connected to Firebase Authentication and Cloud Firestore for user profiles, listings, and donation tracking.',
    techStack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Provider'],
    importantFeatures: [
      'Integrated e-commerce catalog and community donation module',
      'User onboarding, profile management, and activity tracking',
      'Real-time listing updates backed by Cloud Firestore',
    ],
    integrations: ['Firebase Authentication', 'Cloud Firestore', 'Firebase Storage'],
    screenshots: [
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara1.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara2.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara3.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara4.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara5.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara6.png',
    ],
    verifiedOutcomes: [
      'Complete multi-screen mobile product built and showcased with real application captures',
    ],
    links: [],
  },
  {
    id: 'united-proposal',
    title: 'United Proposal',
    subtitle: 'Service request, matching & rapid response mobile workflow app',
    industry: 'Marketplace',
    industryId: 'marketplace',
    flagship: false,
    engagementType: 'Agency Mobile Delivery (Devsinn’s Technologies)',
    overview:
      'A service-request and proposal mobile application designed to streamline client inquiries, structured intake, and fast turnaround confirmations.',
    businessProblem:
      'Service buyers waited too long for unstructured responses over email and chat, while teams lacked a clean mobile intake flow.',
    productSolution:
      'Implemented a clean Flutter mobile experience guiding users through structured requests, live confirmation states, and inbox follow-ups.',
    myRole:
      'Flutter / Mobile App Developer at Devsinn’s Technologies—leading UI/UX implementation, API integration, and mobile responsiveness.',
    technicalArchitecture:
      'Flutter mobile client integrated with REST backend services and notification hooks for inquiry confirmation.',
    techStack: ['Flutter', 'Dart', 'REST APIs', 'Clean UI Components'],
    importantFeatures: [
      'Structured multi-step proposal request workflow',
      'Instant request acknowledgment and status tracking',
      'Responsive Android & iOS layout architecture',
    ],
    integrations: ['REST Backend APIs', 'Email / Inbox Notification Flow'],
    screenshots: [
      '/assets/images/flutter-projects/United proposal/united-proposal1.png',
      '/assets/images/flutter-projects/United proposal/united-proposal2.png',
      '/assets/images/flutter-projects/United proposal/united-proposal4.png',
      '/assets/images/flutter-projects/United proposal/united-proposal5.png',
    ],
    verifiedOutcomes: [
      'Delivered production-ready mobile UI and API integration during tenure at Devsinn’s Technologies',
    ],
    links: [],
    confidentialityNote: 'Client backend endpoints and internal business records remain private.',
  },
  {
    id: 'ai-dispatch',
    title: 'AI Dispatching & Voice Automation',
    subtitle: 'Vapi-powered voice AI assistant integrated with dispatch task workflows',
    industry: 'AI & Automation / Logistics',
    industryId: 'ai-automation',
    flagship: false,
    engagementType: 'Agency Product Build (Sovanza)',
    overview:
      'An AI-assisted dispatch and communication workflow built during my FlutterFlow & product engineering tenure at Sovanza, automating incoming dispatch queries and task routing.',
    businessProblem:
      'Operations coordinators spent excessive time answering repetitive dispatch status calls and manually logging routine task updates.',
    productSolution:
      'Integrated Vapi voice AI APIs with structured application workflows so the assistant could handle incoming queries, capture task parameters, and trigger dispatch updates.',
    myRole:
      'FlutterFlow & API Integration Developer at Sovanza—architecting the Vapi integration, task-handling workflows, and real-time operational UI.',
    technicalArchitecture:
      'FlutterFlow cross-platform interface wired to Vapi voice AI endpoints and structured REST webhooks for task creation and status updates.',
    techStack: ['FlutterFlow', 'Vapi Voice AI', 'REST Webhooks', 'Workflow Automation'],
    importantFeatures: [
      'Automated voice AI call handling for routine dispatch queries',
      'Structured task capture and status routing into operational queues',
      'Operator visibility into automated actions and escalations',
    ],
    integrations: ['Vapi Voice AI APIs', 'Operational Dispatch Webhooks'],
    screenshots: [],
    previewMockup: {
      kind: 'ai-workflow',
      caption: 'Architectural summary — client UI & voice logs are NDA-protected',
      panels: [
        { label: 'Vapi Voice Agent', detail: 'Handles inbound calls & extracts dispatch intent' },
        { label: 'Task API Bridge', detail: 'Validates payload & creates structured dispatch jobs' },
        { label: 'Operator Console', detail: 'Real-time visibility & human escalation handoff' },
      ],
    },
    verifiedOutcomes: [
      'Delivered working Vapi AI voice-to-dispatch integration for live operational workflows',
    ],
    links: [],
    confidentialityNote: 'Client company name, call transcripts, and internal dashboards are confidential.',
  },
  {
    id: 'fec-school',
    title: 'Fec School',
    subtitle: 'Mobile academic & campus operations companion for schools',
    industry: 'Education',
    industryId: 'education',
    flagship: false,
    engagementType: 'Mobile Product (Verified Screenshots)',
    overview:
      'A mobile school management application centralizing academic updates, student workflows, and daily campus communication.',
    businessProblem:
      'Schools relying on paper notices and fragmented chat groups struggle to keep students, teachers, and parents aligned on schedules and updates.',
    productSolution:
      'Built a clean Flutter mobile application structured for fast daily lookup of student records, announcements, and academic status.',
    myRole:
      'Flutter Developer—implementing responsive mobile screens, navigation architecture, and backend data bindings.',
    technicalArchitecture:
      'Cross-platform Flutter client structured around modular feature views and cloud data persistence.',
    techStack: ['Flutter', 'Dart', 'Firebase / REST APIs', 'Material Design'],
    importantFeatures: [
      'Role-aware school dashboard for students and staff',
      'Structured academic records and campus updates',
      'Lightweight mobile performance across budget Android devices',
    ],
    integrations: ['Cloud Data Sync', 'Authentication'],
    screenshots: [
      '/assets/images/flutter-projects/Fec-school/fec-school1.jpeg',
      '/assets/images/flutter-projects/Fec-school/fec-school2.jpeg',
      '/assets/images/flutter-projects/Fec-school/fec-school3.jpeg',
    ],
    verifiedOutcomes: [
      'Delivered complete mobile screens and verified client workflow demonstrated in local captures',
    ],
    links: [],
  },
  {
    id: 'wilan-learn',
    title: 'WILAN Learn',
    subtitle: 'Leadership & professional development mobile platform (EdTech)',
    industry: 'Education',
    industryId: 'education',
    flagship: false,
    engagementType: 'DivineeSoft Client Case Study',
    overview:
      'Mobile learning platform built for the Women in Leadership Advancement Network (WILAN) to deliver structured leadership courses and community access on mobile.',
    businessProblem:
      'Busy professionals needed reliable mobile access to leadership training cohorts without being tied to desktop LMS portals.',
    productSolution:
      'Delivered a focused mobile learning experience enabling structured course consumption, progress tracking, and accessible mobile navigation.',
    myRole:
      'Mobile & Product Engineering Lead at DivineeSoft Technologies—overseeing Flutter implementation, release readiness, and Google Play delivery standards.',
    technicalArchitecture:
      'Cross-platform mobile architecture designed for low-bandwidth reliability, media playback, and structured module progression.',
    techStack: ['Flutter', 'Dart', 'REST APIs', 'Media Playback', 'Google Play Deployment'],
    importantFeatures: [
      'Structured leadership curriculum and module progress tracking',
      'Mobile-first lesson playback and cohort accessibility',
      'Production store compliance and optimized asset delivery',
    ],
    integrations: ['LMS Content APIs', 'Video / Media Delivery'],
    screenshots: [],
    previewMockup: {
      kind: 'edtech',
      caption: 'Architectural summary — DivineeSoft client case study',
      panels: [
        { label: 'Course Modules', detail: 'Structured leadership tracks & progress states' },
        { label: 'Mobile Playback', detail: 'Accessible learning designed for busy professionals' },
        { label: 'Store Delivery', detail: 'Packaged and optimized for Google Play release' },
      ],
    },
    verifiedOutcomes: [
      'Shipped publicly as a DivineeSoft EdTech case study for Women in Leadership Advancement Network',
    ],
    links: [],
    confidentialityNote: 'Internal learner records and client admin portal remain private.',
  },
  {
    id: 'escroc',
    title: 'Escroc',
    subtitle: 'P2P escrow marketplace & multi-currency wallet application',
    industry: 'Fintech',
    industryId: 'fintech',
    flagship: false,
    engagementType: 'DivineeSoft Fintech Build',
    overview:
      'A mobile peer-to-peer escrow and multi-currency wallet application engineered to make remote transactions safer between buyers and sellers.',
    businessProblem:
      'Remote peer-to-peer buyers and sellers face high trust barriers when transferring funds before goods or services are verified.',
    productSolution:
      'Built a Flutter fintech application supporting structured escrow agreements, multi-currency wallet balances, and transparent transaction state tracking.',
    myRole:
      'Mobile Product Engineer at DivineeSoft Technologies—contributing to Flutter state architecture, multi-step escrow UX, and secure API integration.',
    technicalArchitecture:
      'Flutter client utilizing structured state management and deterministic transaction-state rendering synced with backend escrow APIs.',
    techStack: ['Flutter', 'Dart', 'Clean Architecture', 'REST APIs', 'Wallet State Flows'],
    importantFeatures: [
      'Step-by-step P2P escrow contract creation and milestone tracking',
      'Multi-currency wallet overview and transaction history',
      'Clear dispute and release confirmation states',
    ],
    integrations: ['Payment / Settlement APIs', 'Push Transaction Alerts'],
    screenshots: [],
    previewMockup: {
      kind: 'fintech',
      caption: 'Architectural summary — private client fintech product',
      panels: [
        { label: 'Escrow Flow', detail: 'Agreement creation, funding hold & milestone release' },
        { label: 'Wallet View', detail: 'Multi-currency balances & audit-ready ledger' },
        { label: 'API Security', detail: 'Deterministic server-validated state transitions' },
      ],
    },
    verifiedOutcomes: [
      'Delivered end-to-end Flutter fintech build under DivineeSoft Technologies',
    ],
    links: [],
    confidentialityNote: 'Client financial infrastructure, production endpoints, and user data are strictly confidential.',
  },
];
