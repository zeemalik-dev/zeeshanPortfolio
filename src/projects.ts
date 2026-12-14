export type Shot = { file: string; alt: string };
export type MobileShot = Shot & { framed?: boolean };

type CaseStudyCopy = {
  client?: string;
  dates?: string;
  problem: string;
  features: string[];
  implementation?: string;
  outcome?: string;
};

export type Project = {
  title: string;
  category: string;
  description: string;
  overview?: string;
  contribution?: string;
  stack?: string[];
  banner?: Shot;
  mobileScreens?: MobileShot[];
  caseStudy?: CaseStudyCopy;
  link?: string;
  assetNote?: string;
};

export const projects: Project[] = [
  {
    title: 'BarberzHub',
    category: 'Marketplace · Mobile & web',
    description: 'A dedicated marketplace connecting barbers and shops through job discovery, booth rentals, and professional profiles.',
    overview: 'BarberzHub gives grooming professionals a place to build a portfolio and find opportunities. Shops can list jobs and chairs, with mobile and web experiences built around each role.',
    contribution: 'Product architecture, mobile engineering, billing and notification integrations, and coordination of App Store and Google Play releases at DivineeSoft Technologies.',
    stack: ['Flutter', 'Dart', 'Next.js', 'REST APIs', 'Google Maps', 'Apple In-App Purchases', 'Google Play Billing'],
    link: 'https://barberzhub.com',
    banner: { file: 'barberzhub-showcase-1', alt: 'BarberzHub product artwork showing the mobile marketplace' },
    mobileScreens: [
      { file: 'barberzhub-app-1', alt: 'Home and marketplace navigation' },
      { file: 'barberzhub-app-2', alt: 'Listings and featured content' },
      { file: 'barberzhub-app-3', alt: 'Barber profile' },
      { file: 'barberzhub-app-4', alt: 'Conversational search' },
    ],
  },
  {
    title: 'CosmoLink',
    category: 'Beauty · Lifestyle & social discovery',
    description: 'A professional network for the beauty industry, connecting talent, salons, and schools.',
    overview: 'CosmoLink brings beauty professionals, salons, and cosmetology schools into one network. The platform spans mobile and web, with an emphasis on professional discovery, hiring, and community.',
    link: 'https://cosmolynk.com',
    banner: { file: 'cosmolink-cover', alt: 'CosmoLink banner presenting the beauty-industry network' },
  },
  {
    title: 'PetroQwiq',
    category: 'Logistics · On-demand fuel',
    description: 'Mobile fuel ordering and delivery tracking, with coordinated workflows for customers and drivers.',
    overview: 'The product connects customers ordering fuel with drivers fulfilling deliveries and the operations team coordinating them. Customers can track the tanker and manage their virtual fuel balance.',
    contribution: 'Mobile product architecture, Google Maps location workflows, and order synchronization between customer and driver apps.',
    stack: ['Flutter', 'Google Maps SDK', 'REST APIs', 'Firebase Cloud Messaging'],
    link: 'https://petroqwiq.com',
    banner: { file: 'petroqwiq', alt: 'PetroQwiq product artwork with fuel-ordering and live-map screens' },
  },
  {
    title: 'AI Dispatching App',
    category: 'AI voice · Operations',
    description: 'A voice assistant that routes routine dispatch queries into an operations workflow.',
    overview: 'The assistant handles routine calls, captures the information operators need, and passes structured tasks into the dispatch workflow.',
    contribution: 'At Sovanza, built the Vapi integration, task-handling workflows, and operational interface.',
    stack: ['FlutterFlow', 'Vapi Voice AI', 'REST webhooks'],
    assetNote: 'Internal dashboards and call records are confidential.',
  },
  {
    title: 'DivineeSoft GYM Pro',
    category: 'Business software · Gym management',
    description: 'Gym management software for handling memberships and tracking attendance.',
    overview: 'DivineeSoft GYM Pro is gym management software with a mobile app, desktop software, and a management dashboard. It covers gym memberships and attendance.',
    caseStudy: {
      problem: 'Gym staff needed a way to manage memberships and track attendance.',
      features: ['Membership management', 'Attendance tracking', 'Mobile app', 'Desktop software', 'Management dashboard'],
    },
  },
  {
    title: 'WILAN Learn',
    category: 'Education · Mobile learning',
    description: 'A mobile learning app for the WILAN Women’s Leadership Institute.',
    overview: 'WILAN Learn gives the institute’s community of women a place to find courses, events, study materials, and bundles. The Explore screen lets learners filter and sort those resources.',
    link: 'https://wilaninstitute.app',
    banner: { file: 'wilan-cover', alt: 'WILAN Women’s Leadership Institute banner with the Explore screen and its Filter & Sort control' },
    caseStudy: {
      client: 'WILAN Women’s Leadership Institute',
      problem: 'Learners needed a way to find the institute’s learning resources and events from their phones.',
      features: ['Course discovery', 'Event discovery', 'Study materials', 'Learning bundles', 'Filtering and sorting in Explore'],
    },
  },
  {
    title: 'Escroc',
    category: 'Fintech · Escrow & wallets',
    description: 'A Flutter app for managing escrow deals and wallet activity.',
    overview: 'Buyers and sellers use Escroc to create and track escrow deals, talk about a transaction, and follow payment and release steps. The same app also handles related wallet activity.',
    banner: { file: 'escroc-cover', alt: 'Escroc cover showing the escrow dashboard and wallet interface' },
    caseStudy: {
      problem: 'Buyers and sellers needed one place to see a deal’s status, communicate, and follow the steps from payment to release.',
      features: [
        'Create and track escrow deals',
        'Pay using supported manual or crypto options',
        'Message the other party and share files in-app',
        'Request a payment release or raise a dispute',
        'Add, exchange, or withdraw wallet funds and view transactions',
        'Verify email, complete KYC, and optionally enable two-factor authentication',
      ],
      implementation: 'The mobile app is built in Flutter. Available payment methods and features depend on the connected Escroc backend.',
    },
  },
  {
    title: 'KuTaGjej',
    category: 'Classifieds · Services discovery',
    description: 'An Albanian classifieds app for finding listings and services.',
    overview: 'KuTaGjej is an Albanian classifieds app. People can use it to search across listings such as property, cars, jobs, marketplace items, and businesses.',
    banner: { file: 'kutagjej-cover', alt: 'KuTaGjej classifieds banner showing listings for property, cars, jobs, and more' },
    caseStudy: {
      problem: 'People looking for property, cars, jobs, or services needed one place to browse and search Albanian classifieds.',
      features: ['Property listings', 'Car listings', 'Job listings', 'Marketplace listings', 'Business and service listings', 'Classifieds search'],
      implementation: 'The app uses Flutter and Dart. Firebase provides Authentication, Firestore, Storage, and Cloud Messaging. Algolia powers search.',
    },
  },
  {
    title: 'Ancode',
    category: 'Web & mobile · Access to information',
    description: 'An Italian platform that uses memorable codes to make links and notes easier to share and find.',
    overview: 'People can look up an ANCODE, create a code for a link or note, associate it with a municipality, and revisit recent searches. The supplied screenshots show the web lookup experience and the mobile creation and history flows.',
    link: 'https://ancode.it',
    banner: { file: 'ancode-cover', alt: 'Ancode desktop lookup page and mobile code creation screen in Italian' },
    mobileScreens: [
      { file: 'ancode-lookup', alt: 'Look up a link or note using an ANCODE', framed: true },
      { file: 'ancode-create', alt: 'Create a code and associate it with a municipality', framed: true },
      { file: 'ancode-history', alt: 'Revisit a code in the recent search history', framed: true },
    ],
  },
  {
    title: 'Tegal',
    category: 'Dating · iOS & AI-assisted discovery',
    description: 'A dating app with AI-assisted search to help people find relevant matches.',
    overview: 'Tegal is a dating app for meeting singles nearby or elsewhere. My work focused on the iOS app and making search useful for finding matches.',
    contribution: 'I built the iOS app and integrated Firebase AI Logic into search and match discovery.',
    banner: { file: 'tegal-cover', alt: 'Tegal banner featuring the dating app’s discovery screens' },
    link: 'https://tegalapp.com/',
    caseStudy: {
      problem: 'People looking to meet someone needed a way to search for matches relevant to what they were looking for.',
      features: ['iOS dating experience', 'AI-assisted search', 'Match discovery'],
      implementation: 'I integrated Firebase AI Logic into the iOS search experience to support the way users discover matches.',
    },
  },
];
