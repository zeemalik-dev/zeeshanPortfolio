export interface IndustryScenario {
  id: string;
  name: string;
  shortLabel: string;
  tagline: string;
  intro: string;
  businessProblem: string;
  digitalSolution: string;
  isIllustrativeConcept: boolean;
  relatedCaseStudyIds: string[];
  mobileSurface: {
    appName: string;
    primaryUser: string;
    screens: string[];
    keyMetricLabel: string;
    statusPill: string;
  };
  webSurface: {
    portalName: string;
    primaryOperator: string;
    modules: string[];
    liveStateLabel: string;
  };
  backendLayer: {
    services: string[];
    integrations: string[];
  };
  workflows: string[];
}

export const industriesData: IndustryScenario[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    shortLabel: 'Healthcare',
    tagline: 'Patient care, scheduling & teleconsultation ecosystems',
    intro:
      'Digital healthcare products succeed when patients can book care in seconds while clinics manage schedules, records, and follow-ups without administrative bottlenecks.',
    businessProblem:
      'Clinics and health startups lose patients to fragmented phone booking, missed appointment reminders, and disconnected video or intake tools.',
    digitalSolution:
      'A unified patient mobile app paired with a clinician web portal—covering slot booking, encrypted consultation rooms, digital prescriptions, and automated reminders.',
    isIllustrativeConcept: true,
    relatedCaseStudyIds: [],
    mobileSurface: {
      appName: 'Patient Care Mobile',
      primaryUser: 'Patients & Caregivers',
      screens: ['Doctor Discovery & Slots', 'Video Consultation Room', 'Visit History & Care Notes'],
      keyMetricLabel: 'Appointment & Intake Flow',
      statusPill: 'Real-Time Slots',
    },
    webSurface: {
      portalName: 'Clinic Operations Console',
      primaryOperator: 'Doctors & Front-Desk Staff',
      modules: ['Schedule & Availability Matrix', 'Patient Intake Queue', 'Consultation Notes & Billing'],
      liveStateLabel: 'Role-Based Access',
    },
    backendLayer: {
      services: ['REST / GraphQL API', 'PostgreSQL + Audit Logs', 'Role-Based Auth'],
      integrations: ['Agora / LiveKit Video', 'Stripe Billing', 'FCM / OneSignal Reminders'],
    },
    workflows: [
      'Patient filters specialists by availability, selects an in-person or video slot, and completes digital intake.',
      'Automated push and email reminders reduce no-shows ahead of the appointment window.',
      'Clinician launches a real-time video session from the web dashboard and logs structured visit notes.',
      'Follow-up schedule and receipts sync instantly back to the patient mobile app.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    shortLabel: 'Fintech',
    tagline: 'Escrow workflows, digital wallets & compliant transaction ledgers',
    intro:
      'Financial products require crystal-clear user trust, deterministic state transitions, and zero ambiguity around balances, fees, and settlement states.',
    businessProblem:
      'Peer-to-peer marketplaces and financial platforms face payment disputes, manual reconciliation errors, and abandoned onboarding when verification feels clunky.',
    digitalSolution:
      'A multi-step mobile wallet and escrow architecture with auditable ledger states, milestone release controls, and an administrative risk-review dashboard.',
    isIllustrativeConcept: false,
    relatedCaseStudyIds: ['escroc'],
    mobileSurface: {
      appName: 'Wallet & Escrow App',
      primaryUser: 'Buyers, Sellers & Account Holders',
      screens: ['Multi-Currency Wallet', 'Escrow Milestone Tracker', 'Transaction & Receipt Ledger'],
      keyMetricLabel: 'Milestone Release Control',
      statusPill: 'Escrow Active',
    },
    webSurface: {
      portalName: 'Compliance & Treasury Desk',
      primaryOperator: 'Finance & Risk Administrators',
      modules: ['Dispute Resolution Queue', 'Transaction Ledger Audit', 'Fee & Payout Rules'],
      liveStateLabel: 'Ledger Verified',
    },
    backendLayer: {
      services: ['Idempotent Payment APIs', 'PostgreSQL Double-Entry Ledger', 'Webhook Verification'],
      integrations: ['Stripe Connect', 'KYC / Identity Providers', 'Biometric App Lock'],
    },
    workflows: [
      'User completes verified onboarding and funds a wallet or escrow contract using card or transfer rails.',
      'Funds are held in a deterministic pending state until agreed delivery milestones are confirmed.',
      'Both parties track live status changes with timestamped receipts and dispute escalation triggers.',
      'Admin treasury desk audits flagged transactions and releases payouts with full history.',
    ],
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    shortLabel: 'E-commerce',
    tagline: 'High-conversion mobile storefronts, catalog sync & checkout flows',
    intro:
      'Modern commerce brands need native mobile speed, effortless cart recovery, and synchronized inventory across web and mobile storefronts.',
    businessProblem:
      'Generic mobile web wrappers suffer from slow checkout, poor repeat engagement, and out-of-sync stock counts across multiple sales channels.',
    digitalSolution:
      'A fast cross-platform shopping app synced in real time with your catalog backend, featuring saved carts, order tracking, and push-triggered retention.',
    isIllustrativeConcept: false,
    relatedCaseStudyIds: ['bhai-chara', 'seria-pro'],
    mobileSurface: {
      appName: 'Commerce Storefront App',
      primaryUser: 'Shoppers & Repeat Buyers',
      screens: ['Visual Catalog & Filters', 'One-Tap Cart & Checkout', 'Live Order & Delivery Status'],
      keyMetricLabel: 'Synced Inventory & Cart',
      statusPill: 'Checkout Ready',
    },
    webSurface: {
      portalName: 'Merchant & Inventory Hub',
      primaryOperator: 'Store Owners & Fulfillment Team',
      modules: ['SKU & Variant Manager', 'Order Fulfillment Board', 'Promotions & Coupons'],
      liveStateLabel: 'Stock Synced',
    },
    backendLayer: {
      services: ['Catalog & Cart APIs', 'WooCommerce / Custom Backend', 'Order Webhook Pipeline'],
      integrations: ['Stripe / In-App Payments', 'Apple Pay & Google Pay', 'FCM Order Alerts'],
    },
    workflows: [
      'Shopper browses categorized products with instant search, variant selection, and wishlist persistence.',
      'Cart validates live stock levels before presenting localized shipping and payment options.',
      'Order confirmation triggers warehouse fulfillment updates in the merchant web console.',
      'Push notifications keep customers updated from dispatch to doorstep delivery.',
    ],
  },
  {
    id: 'restaurant-delivery',
    name: 'Restaurant & Food Delivery',
    shortLabel: 'Food & Delivery',
    tagline: 'Ordering, kitchen queues & live courier dispatch',
    intro:
      'Food businesses lose margin to third-party aggregator fees and operational chaos when customer ordering, kitchen prep, and driver routing are disconnected.',
    businessProblem:
      'Restaurants rely on expensive marketplace apps and lose direct customer relationships while struggling with inaccurate prep times and missed courier handoffs.',
    digitalSolution:
      'Branded customer ordering apps, a tablet-ready kitchen order board, and a live courier app connected by real-time WebSocket status updates.',
    isIllustrativeConcept: true,
    relatedCaseStudyIds: [],
    mobileSurface: {
      appName: 'Ordering & Courier Apps',
      primaryUser: 'Diners & Delivery Couriers',
      screens: ['Menu & Modifier Builder', 'Live Order Prep Progress', 'Driver Turn-by-Turn Handoff'],
      keyMetricLabel: 'Live Kitchen-to-Door Sync',
      statusPill: 'Order Tracking',
    },
    webSurface: {
      portalName: 'Kitchen & Branch Portal',
      primaryOperator: 'Restaurant Managers & Kitchen',
      modules: ['Live Ticket Queue', 'Menu & Modifier Pricing', 'Courier Dispatch Map'],
      liveStateLabel: 'Kitchen Live',
    },
    backendLayer: {
      services: ['WebSocket Order Bus', 'Geofenced Dispatch Engine', 'Multi-Branch Menu API'],
      integrations: ['Google Maps Routing', 'Stripe Split Payouts', 'Thermal Receipt / POS Sync'],
    },
    workflows: [
      'Customer customizes meals with modifiers, schedules delivery or pickup, and pays in-app.',
      'Order lands instantly on the kitchen queue with prep timer and acceptance confirmation.',
      'Nearby driver receives assignment with pickup ETA and live customer map pin.',
      'Customer tracks courier arrival in real time and receives digital receipt.',
    ],
  },
  {
    id: 'barbershop-beauty',
    name: 'Barbershop & Beauty',
    shortLabel: 'Barbershop & Beauty',
    tagline: 'Industry networks, shop bookings, booth rentals & talent discovery',
    intro:
      'Service-driven grooming and beauty businesses need tools built around chairs, schedules, portfolios, and local talent—not generic calendar links.',
    businessProblem:
      'Shop owners struggle to fill open chairs, barbers lack a dedicated portfolio and career hub, and clients bounce between DMs to book appointments.',
    digitalSolution:
      'A multi-sided industry ecosystem combining mobile apps for professionals and clients with web portals for shop management, hiring, and booth rentals.',
    isIllustrativeConcept: false,
    relatedCaseStudyIds: ['barberzhub-link', 'cosmolink'],
    mobileSurface: {
      appName: 'BarberzLink / Pro Mobile',
      primaryUser: 'Barbers, Stylists & Clients',
      screens: ['Pro Portfolio & Feed', 'Shop & Booth Discovery', 'Booking & Job Applications'],
      keyMetricLabel: 'Multi-Role Marketplace',
      statusPill: 'Production Live',
    },
    webSurface: {
      portalName: 'Shop & Network Web Platform',
      primaryOperator: 'Shop Owners & Platform Admins',
      modules: ['Chair & Job Listings', 'Shop Profile Verification', 'Subscription & Boost Controls'],
      liveStateLabel: 'Multi-Tenant SaaS',
    },
    backendLayer: {
      services: ['Multi-Role REST APIs', 'Media & Portfolio Storage', 'Subscription Entitlements'],
      integrations: ['RevenueCat / IAP', 'Stripe', 'Google Maps & Places'],
    },
    workflows: [
      'Shop owners publish verified salon profiles, open chairs, and hiring posts from web or mobile.',
      'Professionals showcase work galleries, apply to openings, and manage client bookings.',
      'Clients discover nearby shops on an interactive map and book services directly.',
      'Subscriptions and featured placements unlock via unified mobile IAP and web Stripe billing.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    shortLabel: 'Gaming',
    tagline: 'Interactive mobile mechanics, progression & live leaderboards',
    intro:
      'Retention in mobile gaming depends on responsive frame rates, tactile feedback, fair progression loops, and frictionless social competition.',
    businessProblem:
      'Interactive game concepts often stall due to sluggish UI loops, unreliable offline state persistence, or poorly integrated monetization.',
    digitalSolution:
      'Cross-platform mobile game experiences combining custom rendering, local/cloud state sync, leaderboard backends, and native in-app purchase flows.',
    isIllustrativeConcept: true,
    relatedCaseStudyIds: [],
    mobileSurface: {
      appName: 'Cross-Platform Game Client',
      primaryUser: 'Players',
      screens: ['Interactive Gameplay Canvas', 'Daily Challenges & Rewards', 'Global Leaderboard'],
      keyMetricLabel: '60fps Gameplay Loop',
      statusPill: 'Offline + Sync',
    },
    webSurface: {
      portalName: 'LiveOps & Content Console',
      primaryOperator: 'Game Producers',
      modules: ['Level & Challenge Config', 'Reward Tuning', 'Player Moderation'],
      liveStateLabel: 'Remote Config',
    },
    backendLayer: {
      services: ['Leaderboard & Match API', 'Cloud Save Sync', 'Anti-Tamper Validation'],
      integrations: ['Apple & Google In-App Purchases', 'Firebase Remote Config', 'Social Auth'],
    },
    workflows: [
      'Player launches immediately into a responsive session with zero mandatory sign-up friction.',
      'Scores and unlocks persist locally first and sync seamlessly when connectivity resumes.',
      'Remote configuration rolls out seasonal challenges without requiring an app-store resubmission.',
      'Verified In-App Purchases unlock optional cosmetic packs or progression boosts.',
    ],
  },
  {
    id: 'maps-location',
    name: 'Maps & Location Services',
    shortLabel: 'Maps & Location',
    tagline: 'Live GPS tracking, geofencing & spatial discovery apps',
    intro:
      'Location-first apps win on precision, battery efficiency, and intuitive map clustering—turning raw coordinates into clear real-world action.',
    businessProblem:
      'Many map-based apps drain battery, lag when rendering hundreds of markers, or lose tracking reliability when devices switch networks.',
    digitalSolution:
      'Native-speed map interfaces with custom marker clustering, background location throttling, geofence triggers, and turn-by-turn route links.',
    isIllustrativeConcept: false,
    relatedCaseStudyIds: ['petroqwiq', 'spot-brighton'],
    mobileSurface: {
      appName: 'Spatial Discovery & Tracking',
      primaryUser: 'Explorers & Field Operators',
      screens: ['Clustered Interactive Map', 'Saved & Visited Places', 'Live Route & ETA Overlay'],
      keyMetricLabel: 'Geofenced Precision',
      statusPill: 'GPS Active',
    },
    webSurface: {
      portalName: 'Geo-Zone & Fleet Command',
      primaryOperator: 'Operations Coordinators',
      modules: ['Live Asset Pinboard', 'Service Area Polygons', 'Place Directory Manager'],
      liveStateLabel: 'Live Coordinates',
    },
    backendLayer: {
      services: ['PostGIS / Geo-Query API', 'WebSocket Location Stream', 'Place Caching Layer'],
      integrations: ['Google Maps SDK & Places', 'Geolocator / Background GPS', 'Push Geofence Alerts'],
    },
    workflows: [
      'App captures permission cleanly and fetches nearby places or active units within viewport bounds.',
      'Users filter by category, distance, or live status and save favorite locations.',
      'Background location streams update operator maps with adaptive intervals to protect battery.',
      'Entering or leaving defined service polygons triggers automated notifications.',
    ],
  },
  {
    id: 'sos-emergency',
    name: 'SOS & Emergency Applications',
    shortLabel: 'SOS & Emergency',
    tagline: 'One-tap panic alerts, live coordinates & responder dispatch',
    intro:
      'In safety-critical moments, every second and every tap matters. Interfaces must work under stress, on weak connections, and without confusion.',
    businessProblem:
      'Traditional emergency hotlines lack automatic GPS context, silent alert modes, and instant broadcast to trusted contacts and nearest responders.',
    digitalSolution:
      'A high-reliability SOS mobile client paired with an instant responder dispatch console broadcasting live coordinates, audio/video cues, and status updates.',
    isIllustrativeConcept: false,
    relatedCaseStudyIds: ['emergency-sos'],
    mobileSurface: {
      appName: 'Rapid SOS Mobile Client',
      primaryUser: 'End Users & Field Responders',
      screens: ['One-Tap Hold SOS Trigger', 'Live Location Broadcast', 'Trusted Contact Circle'],
      keyMetricLabel: 'Low-Latency Alerting',
      statusPill: 'Priority Channel',
    },
    webSurface: {
      portalName: 'Incident Dispatch Desk',
      primaryOperator: 'Safety & Response Coordinators',
      modules: ['Active Alert Map', 'Responder Assignment', 'Incident Timeline Log'],
      liveStateLabel: 'Alert Monitoring',
    },
    backendLayer: {
      services: ['Priority Alert Pipeline', 'Redundant Location Sync', 'Incident State Machine'],
      integrations: ['FCM High-Priority Push', 'Twilio / SMS Fallback', 'Google Maps Live Pin'],
    },
    workflows: [
      'User triggers an SOS alert via a deliberate hold gesture designed to prevent accidental presses.',
      'Device captures GPS coordinates and sends high-priority notifications with SMS fallback.',
      'Dispatch desk views the live incident pin, assigns a responder, and logs status transitions.',
      'Trusted contacts receive live tracking links until the incident is safely resolved.',
    ],
  },
  {
    id: 'government-public',
    name: 'Government & Public Sector',
    shortLabel: 'Public Sector',
    tagline: 'Accessible civic portals, municipal services & citizen reporting',
    intro:
      'Public-sector software must serve citizens of all technical backgrounds with dependable uptime, clear workflows, and accountable service tracking.',
    businessProblem:
      'Citizens face paper forms, unclear office queues, and zero visibility into request status, while municipal teams wrestle with manual data entry.',
    digitalSolution:
      'An accessible citizen web and mobile portal connected to departmental review queues, document uploads, and transparent status notifications.',
    isIllustrativeConcept: true,
    relatedCaseStudyIds: [],
    mobileSurface: {
      appName: 'Citizen Services App',
      primaryUser: 'Residents & Field Inspectors',
      screens: ['Service Request Wizard', 'Geo-Tagged Issue Report', 'Application Status Tracker'],
      keyMetricLabel: 'Accessible Civic UX',
      statusPill: 'Ticket Tracked',
    },
    webSurface: {
      portalName: 'Municipal Casework Portal',
      primaryOperator: 'Department Officers & Admins',
      modules: ['Department Routing Queue', 'Document Verification', 'SLA & Resolution Audit'],
      liveStateLabel: 'Department Synced',
    },
    backendLayer: {
      services: ['Role-Segregated API', 'PostgreSQL Case Records', 'Audit Trail Service'],
      integrations: ['Document Storage', 'Multi-Language i18n', 'Email & SMS Notices'],
    },
    workflows: [
      'Citizen submits a civic request or geo-tagged report in plain language from mobile or web.',
      'System routes the case automatically to the responsible municipal department.',
      'Officers review attachments, request clarifications if needed, and update resolution stages.',
      'Citizen receives transparent milestone updates from submission to completion.',
    ],
  },
  {
    id: 'education',
    name: 'Education',
    shortLabel: 'Education',
    tagline: 'Learning platforms, school operations & student-parent sync',
    intro:
      'EdTech and school platforms thrive when courses, attendance, assignments, and parent communication live in one calm, distraction-free product.',
    businessProblem:
      'Institutions and training networks juggle spreadsheets, chat groups, and video links—making learner progress invisible and administration exhausting.',
    digitalSolution:
      'Cross-platform learner apps and institutional dashboards supporting structured courses, attendance, assessments, and real-time parent/mentor updates.',
    isIllustrativeConcept: false,
    relatedCaseStudyIds: ['wilan-learn', 'fec-school'],
    mobileSurface: {
      appName: 'Learner & Campus Mobile',
      primaryUser: 'Students, Parents & Fellows',
      screens: ['Course Modules & Media', 'Attendance & Fee Ledger', 'Assignments & Certificates'],
      keyMetricLabel: 'Structured Learning Flow',
      statusPill: 'Progress Synced',
    },
    webSurface: {
      portalName: 'Academic Admin Console',
      primaryOperator: 'Educators & School Admins',
      modules: ['Curriculum Builder', 'Cohort & Class Roster', 'Announcements & Reports'],
      liveStateLabel: 'Cohort Active',
    },
    backendLayer: {
      services: ['LMS Progress API', 'Media Streaming Delivery', 'Role-Based Portal Auth'],
      integrations: ['Firebase / Supabase', 'Video Hosting', 'Push Class Reminders'],
    },
    workflows: [
      'Instructors publish modules, schedules, and learning materials from the web admin portal.',
      'Students access lessons, track completion progress, and submit assignments on mobile.',
      'Parents or mentors view attendance, updates, and milestone notices in real time.',
      'Platform tracks cohort completion and generates structured progress summaries.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness & Wellness',
    shortLabel: 'Fitness & Wellness',
    tagline: 'Workout tracking, gym SaaS, memberships & coaching plans',
    intro:
      'Health and fitness brands succeed when daily tracking takes seconds and gym or studio operators can automate memberships and coaching check-ins.',
    businessProblem:
      'Gyms and fitness creators lose members due to clunky spreadsheet plans, manual renewal reminders, and unengaging tracking apps.',
    digitalSolution:
      'A sleek member mobile app for workouts, habits, and class bookings paired with a gym management dashboard for plans, trainers, and recurring billing.',
    isIllustrativeConcept: false,
    relatedCaseStudyIds: ['divineesoft-gym'],
    mobileSurface: {
      appName: 'Member Training App',
      primaryUser: 'Members & Athletes',
      screens: ['Today’s Workout & Sets', 'Progress & Body Metrics', 'Membership & Class Pass'],
      keyMetricLabel: 'Daily Habit Loop',
      statusPill: 'Plan Active',
    },
    webSurface: {
      portalName: 'Gym & Coaching SaaS',
      primaryOperator: 'Gym Owners & Trainers',
      modules: ['Member Check-In & Plans', 'Program Templates', 'Recurring Billing Dashboard'],
      liveStateLabel: 'Subscriptions Live',
    },
    backendLayer: {
      services: ['Workout & Metric API', 'Subscription Webhook Engine', 'Trainer Assignment Logic'],
      integrations: ['Stripe / RevenueCat', 'Wearable / Health Hooks', 'Push Workout Nudges'],
    },
    workflows: [
      'Member subscribes to a gym plan or coaching tier and receives a personalized weekly split.',
      'During workouts, sets and reps log offline-first and sync immediately to progress charts.',
      'Trainers review adherence from the web console and adjust targets for the next cycle.',
      'Automated billing handles renewals, freezes, and membership QR pass access.',
    ],
  },
  {
    id: 'social-community',
    name: 'Social & Community',
    shortLabel: 'Social & Community',
    tagline: 'Real-time feeds, messaging, groups & moderation workflows',
    intro:
      'Community platforms live or die by feed responsiveness, real-time messaging reliability, and healthy moderation tools that scale with user activity.',
    businessProblem:
      'Niche communities outgrow generic chat groups quickly, suffering from noisy threads, slow media uploads, and zero structured discovery.',
    digitalSolution:
      'A dedicated social mobile and web experience featuring curated feeds, direct/group chat, rich media uploads, and built-in reporting and moderation.',
    isIllustrativeConcept: false,
    relatedCaseStudyIds: ['bhai-chara', 'barberzhub-link'],
    mobileSurface: {
      appName: 'Community Social App',
      primaryUser: 'Community Members & Creators',
      screens: ['Curated Activity Feed', 'Real-Time Chat & Threads', 'Member Profiles & Badges'],
      keyMetricLabel: 'Real-Time Engagement',
      statusPill: 'WebSocket Live',
    },
    webSurface: {
      portalName: 'Community Moderation Desk',
      primaryOperator: 'Community Managers',
      modules: ['Flagged Content Queue', 'Member Role Controls', 'Pinned Announcements'],
      liveStateLabel: 'Moderation Ready',
    },
    backendLayer: {
      services: ['Feed Pagination & Caching', 'WebSocket / Firestore Chat', 'Media Compression Pipeline'],
      integrations: ['FCM / OneSignal', 'Cloud Storage CDN', 'Content Safety Filters'],
    },
    workflows: [
      'Member creates a post with compressed media that uploads smoothly even on mobile data.',
      'Followers receive real-time thread updates and direct message notifications.',
      'Community members can report inappropriate content directly from any post or profile.',
      'Moderators review flagged items in the web console with one-click action logs.',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    shortLabel: 'Logistics',
    tagline: 'Fleet dispatch, proof of delivery & multi-stop route visibility',
    intro:
      'Logistics teams need absolute clarity across dispatchers, drivers, and customers—eliminating blind spots between pickup, transit, and proof of delivery.',
    businessProblem:
      'Dispatch teams waste hours calling drivers for location updates while customers lack accurate ETAs and digital delivery confirmation.',
    digitalSolution:
      'An integrated dispatch web console and driver mobile app featuring automated job assignment, live fleet maps, and photo/signature proof of delivery.',
    isIllustrativeConcept: false,
    relatedCaseStudyIds: ['petroqwiq', 'ai-dispatch'],
    mobileSurface: {
      appName: 'Driver & Field App',
      primaryUser: 'Fleet Drivers',
      screens: ['Assigned Manifest Queue', 'Stop Navigation & Geofence', 'Photo & Signature POD'],
      keyMetricLabel: 'Proof of Delivery',
      statusPill: 'Route Active',
    },
    webSurface: {
      portalName: 'Dispatch Command Center',
      primaryOperator: 'Fleet Dispatchers',
      modules: ['Live Fleet Map', 'Load & Driver Matching', 'Exception & Delay Alerts'],
      liveStateLabel: 'Telemetry Synced',
    },
    backendLayer: {
      services: ['Dispatch State Engine', 'Real-Time Telemetry Socket', 'Document & POD Storage'],
      integrations: ['Google Maps Directions', 'Vapi AI Voice Dispatch', 'Automated Client SMS'],
    },
    workflows: [
      'Dispatcher assigns multi-stop manifests or triggers automated AI voice confirmation.',
      'Driver receives stop sequence on mobile with optimized navigation and customer notes.',
      'Upon arrival, driver captures timestamped photo/signature proof of delivery.',
      'Office dashboard and end customer receive instant completion confirmation and invoice data.',
    ],
  },
  {
    id: 'transportation',
    name: 'Transportation',
    shortLabel: 'Transportation',
    tagline: 'Ride scheduling, live transit tracking & passenger safety',
    intro:
      'Passenger and shuttle transport apps must coordinate riders, drivers, and route managers reliably under tight morning and evening schedules.',
    businessProblem:
      'Commuters, school buses, and private shuttles suffer from unpredictable arrival times, manual roll calls, and anxious check-in calls.',
    digitalSolution:
      'Synchronized passenger, driver, and admin apps delivering live vehicle ETAs, boarding check-ins, and route delay notifications.',
    isIllustrativeConcept: true,
    relatedCaseStudyIds: [],
    mobileSurface: {
      appName: 'Rider & Driver Apps',
      primaryUser: 'Passengers, Parents & Drivers',
      screens: ['Live Shuttle / Bus ETA', 'QR / Roster Boarding Check', 'Stop Arrival Alerts'],
      keyMetricLabel: 'Live Transit Visibility',
      statusPill: 'En Route',
    },
    webSurface: {
      portalName: 'Transit Operations Panel',
      primaryOperator: 'Fleet & Route Supervisors',
      modules: ['Route & Stop Editor', 'Shift & Vehicle Roster', 'Delay Broadcast Tool'],
      liveStateLabel: 'Routes Monitored',
    },
    backendLayer: {
      services: ['Real-Time Route Stream', 'Geofence ETA Calculator', 'Shift Schedule API'],
      integrations: ['Google Maps SDK', 'FCM Geofence Alerts', 'Stripe Passes'],
    },
    workflows: [
      'Supervisor defines routes, stops, and assigned vehicles in the operations dashboard.',
      'Driver starts the trip and streams live coordinates while checking passengers in at stops.',
      'Passengers see exact vehicle location and receive an alert 5 minutes before pickup.',
      'Trip completion logs attendance, timing accuracy, and route history.',
    ],
  },
  {
    id: 'marketplace',
    name: 'Marketplace',
    shortLabel: 'Marketplace',
    tagline: 'Two-sided supply & demand matching, messaging & payouts',
    intro:
      'Marketplaces succeed when onboarding both supply and demand feels effortless and transactions stay safely inside your platform.',
    businessProblem:
      'Two-sided startups struggle with split-role UX confusion, off-platform leakage, and complex commission payouts between vendors and buyers.',
    digitalSolution:
      'A cohesive multi-role marketplace across mobile and web featuring role-tailored onboarding, in-app chat, booking/escrow flows, and automated payout splitting.',
    isIllustrativeConcept: false,
    relatedCaseStudyIds: ['barberzhub-link', 'united-proposal', 'escroc'],
    mobileSurface: {
      appName: 'Buyer & Provider App',
      primaryUser: 'Seekers & Service Providers',
      screens: ['Filtered Discovery Feed', 'In-App Inquiry & Quotes', 'Booking & Payout Status'],
      keyMetricLabel: 'Two-Sided Matching',
      statusPill: 'Supply Verified',
    },
    webSurface: {
      portalName: 'Marketplace Operator Hub',
      primaryOperator: 'Platform Founders & Ops',
      modules: ['Vendor Approval Queue', 'Commission & Plan Rules', 'Dispute & Moderation'],
      liveStateLabel: 'Payouts Connected',
    },
    backendLayer: {
      services: ['Search & Matching Engine', 'Multi-Party Chat Service', 'Split-Payment Ledger'],
      integrations: ['Stripe Connect', 'RevenueCat Subscriptions', 'Push & Email Digests'],
    },
    workflows: [
      'Provider creates a structured listing or service profile and passes verification.',
      'Buyer discovers matching providers, compares proposals, and messages in-app.',
      'Payment is authorized via split checkout or milestone escrow upon booking.',
      'Completion triggers automatic platform commission retention and provider payout.',
    ],
  },
  {
    id: 'pos-systems',
    name: 'POS Systems',
    shortLabel: 'POS Systems',
    tagline: 'Cloud point-of-sale, offline billing & multi-branch inventory',
    intro:
      'Retail and hospitality counters cannot stop when Wi-Fi flickers. Modern cloud POS combines instant local checkout with unified multi-store analytics.',
    businessProblem:
      'Legacy cash registers trap inventory data on local machines, while web-only POS tools stall whenever internet connectivity drops.',
    digitalSolution:
      'An offline-capable tablet/desktop POS client synced to a cloud headquarters dashboard for live stock, shift reconciliation, and tax reporting.',
    isIllustrativeConcept: true,
    relatedCaseStudyIds: [],
    mobileSurface: {
      appName: 'Counter Tablet & Companion App',
      primaryUser: 'Cashiers & Store Managers',
      screens: ['Fast Barcode & Touch Cart', 'Offline Queue Sync Status', 'Shift Close & Cash Drawer'],
      keyMetricLabel: 'Offline-First Checkout',
      statusPill: 'Cloud Synced',
    },
    webSurface: {
      portalName: 'Multi-Branch HQ Console',
      primaryOperator: 'Retail Owners & Accountants',
      modules: ['Cross-Store Stock Transfers', 'Daily Sales & Margin Reports', 'Staff Permissions'],
      liveStateLabel: 'HQ Consolidated',
    },
    backendLayer: {
      services: ['Offline Conflict-Free Sync', 'Inventory Ledger API', 'Tax & Receipt Engine'],
      integrations: ['Card Terminal SDKs', 'Thermal Printer Bridge', 'Accounting Export'],
    },
    workflows: [
      'Cashier scans items and completes split cash/card sales instantly, even if offline.',
      'Local database queues transactions and reconciles automatically once connection returns.',
      'Store manager closes shift with automated cash-drawer variance summary.',
      'HQ web console updates consolidated inventory across all branches in real time.',
    ],
  },
  {
    id: 'ai-automation',
    name: 'AI & Automation',
    shortLabel: 'AI & Automation',
    tagline: 'LLM assistants, voice dispatch agents & workflow automation',
    intro:
      'Practical AI delivers ROI when it is wired directly into your real operational APIs—automating repetitive triage, scheduling, and support cleanly.',
    businessProblem:
      'Businesses want AI that actually executes tasks in their database and CRM—not standalone chatboxes that hallucinate or create extra manual work.',
    digitalSolution:
      'Structured AI agents (text and voice) integrated with strict tool-calling boundaries, human escalation paths, and observable workflow logs.',
    isIllustrativeConcept: false,
    relatedCaseStudyIds: ['ai-dispatch'],
    mobileSurface: {
      appName: 'AI-Assisted Product Client',
      primaryUser: 'Customers & Internal Teams',
      screens: ['Contextual AI Assistant', 'Voice / Call Task Summary', 'Human Handoff Approval'],
      keyMetricLabel: 'Tool-Connected AI',
      statusPill: 'Workflow Active',
    },
    webSurface: {
      portalName: 'Agent Orchestration & Logs',
      primaryOperator: 'Operations & Product Owners',
      modules: ['Prompt & Policy Controls', 'Live Transcript & Action Audit', 'Fallback Escalations'],
      liveStateLabel: 'Guardrails Active',
    },
    backendLayer: {
      services: ['Orchestration API', 'Structured Tool Webhooks', 'Vector / Context Retrieval'],
      integrations: ['OpenAI / Gemini / Claude', 'Vapi Voice AI', 'CRM & Calendar Webhooks'],
    },
    workflows: [
      'Incoming customer call or in-app query is routed to a domain-scoped AI agent.',
      'Agent queries live availability or order APIs using validated server-side tool calls.',
      'Structured actions (creating a dispatch ticket or booking) execute with full audit logging.',
      'Edge cases escalate seamlessly to a human operator with complete context attached.',
    ],
  },
];
