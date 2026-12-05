export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  type: 'Leadership' | 'Engineering' | 'Consulting';
  summary: string;
}

export const experienceTimeline: ExperienceEntry[] = [
  {
    company: 'DivineeSoft Technologies',
    role: 'Founder & Product Engineering Lead',
    period: 'Ongoing',
    type: 'Leadership',
    summary:
      'Leading product strategy, architecture, and cross-platform delivery across flagship platforms (BarberzHub, BarberzLink) and client builds spanning mobile, SaaS, and AI workflows.',
  },
  {
    company: 'Sovanza',
    role: 'FlutterFlow & Product Integration Engineer',
    period: 'Feb 2025 – Present',
    type: 'Engineering',
    summary:
      'Delivered location-aware mobile products (Guider, DSCVR), multi-vendor WooCommerce/Dokan commerce apps (Seria / Seria Pro), and Vapi voice AI dispatch automation.',
  },
  {
    company: 'Web Vista Company',
    role: 'Flutter Developer & Team Tech Lead',
    period: 'Sep 2024 – Oct 2025',
    type: 'Engineering',
    summary:
      'Led mobile engineering teams across real-time social networking, fitness tracking, custom reminder tools, and rapid Emergency SOS mobile applications.',
  },
  {
    company: "Devsinn's Technologies",
    role: 'Flutter & FlutterFlow Mobile Developer',
    period: 'Dec 2022 – Feb 2025',
    type: 'Engineering',
    summary:
      'Progressed from part-time Flutter engineer to leading FlutterFlow/AI builds including SendSorta (parent-child app with AI insights), WeTeach, and United Proposal.',
  },
  {
    company: 'Files Technology & Files Studio Pvt Ltd',
    role: 'iOS & Flutter Integration Developer',
    period: 'Mar 2024 – Jul 2024',
    type: 'Engineering',
    summary:
      'Integrated third-party and Rapid APIs into interactive mobile products, partnering across teams on code reviews and iOS build pipelines.',
  },
  {
    company: 'Independent Global Consulting (Upwork · Fiverr · Kwork)',
    role: 'Senior Mobile & Full-Stack Consultant',
    period: '2021 – Present',
    type: 'Consulting',
    summary:
      'Partnering directly with founders and agencies across the US, UK, Europe, and Middle East on MVPs, API integrations, App Store/Play Store releases, and SaaS builds.',
  },
];
