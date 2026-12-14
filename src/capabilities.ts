export interface CapabilityGroup {
  id: string;
  title: string;
  businessOutcome: string;
  items: string[];
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'mobile',
    title: 'Mobile App Engineering',
    businessOutcome: 'Build production-ready iOS and Android applications with polished interfaces, reliable state management, native integrations and scalable cross-platform architecture.',
    items: ['Flutter', 'Dart', 'React Native', 'iOS Development', 'Android Development', 'Swift', 'XML', 'FlutterFlow', 'Firebase', 'Supabase', 'Native Device Integrations', 'App Store Deployment', 'Google Play Deployment'],
  },
  {
    id: 'frontend',
    title: 'Frontend & Web Engineering',
    businessOutcome: 'Create responsive, accessible and performance-focused web applications, customer portals, dashboards and SEO-friendly digital experiences.',
    items: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Web Design', 'Component-Based Architecture', 'Frontend Performance Optimization', 'SEO Implementation'],
  },
  {
    id: 'web-saas',
    title: 'Web Platforms & SaaS Development',
    businessOutcome: 'Turn business requirements into complete SaaS products, multi-role platforms, subscription-based applications and administrative systems.',
    items: ['Next.js', 'React.js', 'Node.js', 'NestJS', 'Express.js', 'Laravel', 'TypeScript', 'Multi-Tenant Architecture', 'Admin Dashboards', 'Subscription Management', 'Role-Based Access Control', 'SaaS Product Development'],
  },
  {
    id: 'backend',
    title: 'Backend Engineering & API Development',
    businessOutcome: 'Develop secure backend services, structured business logic, scalable APIs and data-driven systems that connect applications and external services.',
    items: ['Node.js', 'NestJS', 'Express.js', 'Python', 'Laravel', 'REST APIs', 'GraphQL', 'WebSockets', 'Webhook Integrations', 'Microservices', 'Authentication & Authorization', 'Third-Party API Integration'],
  },
  {
    id: 'databases',
    title: 'Database & Data Architecture',
    businessOutcome: 'Design efficient data structures and reliable persistence layers for applications that require consistency, real-time updates and maintainable data workflows.',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase Firestore', 'Supabase', 'Redis', 'Database Schema Design', 'Data Modeling', 'Query Optimization', 'Real-Time Data Synchronization'],
  },
  {
    id: 'state-quality',
    title: 'Application Architecture & Engineering Practices',
    businessOutcome: 'Keep complex applications maintainable, testable and predictable through clear architectural boundaries and disciplined engineering practices.',
    items: ['BLoC', 'Cubit', 'Riverpod', 'Provider', 'Clean Architecture', 'MVVM', 'SOLID Principles', 'Dependency Injection', 'Modular Architecture', 'Reusable Components', 'Unit & Integration Testing', 'Performance Optimization'],
  },
  {
    id: 'ai',
    title: 'AI Engineering, RAG & Intelligent Automation',
    businessOutcome: 'Build practical AI-powered products that connect language models with business data, custom knowledge bases, application APIs and automated workflows.',
    items: ['Python AI Development', 'OpenAI', 'Google Gemini', 'Anthropic Claude', 'Retrieval-Augmented Generation (RAG)', 'Custom RAG Pipelines', 'Vector Search', 'Embeddings', 'Semantic Search', 'AI Agents', 'AI-Powered Assistants', 'AI Voice Agents', 'Prompt Engineering', 'LLM API Integration', 'Document Processing', 'Knowledge Base Integration', 'Workflow Automation', 'Custom AI Integrations'],
  },
  {
    id: 'cloud-storage',
    title: 'Cloud Infrastructure & File Storage',
    businessOutcome: 'Build dependable cloud-connected applications with scalable storage, secure asset delivery, infrastructure services and controlled access to business resources.',
    items: ['Amazon Web Services (AWS)', 'Amazon S3', 'AWS CloudFront', 'AWS Lambda', 'AWS EC2', 'AWS IAM', 'AWS WAF', 'AWS API Gateway', 'AWS CloudWatch', 'Cloudinary', 'Cloud File Storage', 'Media Upload & Processing', 'CDN Integration', 'Cloud Infrastructure Configuration'],
  },
  {
    id: 'integrations',
    title: 'Payments, Maps & Third-Party Integrations',
    businessOutcome: 'Connect applications with payment providers, location services, communication platforms and external business systems through reliable custom integrations.',
    items: ['Stripe', 'RevenueCat', 'Apple In-App Purchases', 'Google Play Billing', 'Google Maps', 'Firebase Cloud Messaging', 'OneSignal', 'LiveKit', 'Agora', 'Vapi', 'Twilio', 'OAuth 2.0', 'Social Authentication', 'Custom REST Integrations', 'Webhook Automation', 'Third-Party SDK Integration'],
  },
  {
    id: 'devops',
    title: 'DevOps, CI/CD & Production Deployment',
    businessOutcome: 'Automate build and release workflows, streamline deployments, improve production reliability and deliver updates across mobile, web and cloud environments.',
    items: ['CI/CD Pipeline Development', 'GitHub Actions', 'Git & GitHub', 'Docker', 'AWS Deployment', 'Vercel', 'Cloudflare', 'Linux Server Management', 'Environment Configuration', 'Automated Build & Release', 'iOS App Store Deployment', 'Google Play Deployment', 'Web Application Deployment', 'Electron Desktop Builds', 'Production Monitoring', 'Logging & Error Tracking', 'Release Management'],
  },
  {
    id: 'security',
    title: 'Application Security & Performance',
    businessOutcome: 'Protect application infrastructure, secure APIs and user data, reduce common security risks and improve the reliability of production systems.',
    items: ['AWS WAF', 'AWS IAM', 'API Security', 'Authentication & Authorization', 'Role-Based Access Control', 'Secure File Uploads', 'Environment & Secret Management', 'Cloudflare Security', 'Rate Limiting', 'Application Performance Optimization', 'Monitoring & Error Handling'],
  },
];
