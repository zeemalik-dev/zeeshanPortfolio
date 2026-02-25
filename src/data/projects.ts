// Configuration to control which tabs are visible
export const projectsConfig = {
  flutter: {
    mobile: true,
    web: false,
    desktop: false,
  },
  flutterflow: {
    mobile: true,
    web: false,
    desktop: false,
  }
};

const dummyMobileProjects = [
  {
    title: 'Fec School',
    description: 'School management system.',
    images: [
      '/assets/images/flutter-projects/Fec-school/fec-school1.jpeg',
      '/assets/images/flutter-projects/Fec-school/fec-school2.jpeg',
      '/assets/images/flutter-projects/Fec-school/fec-school3.jpeg',
    ],
  },
  {
    title: 'Bhai Chara',
    description: 'A community-driven platform for connecting people.',
    images: [
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara1.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara2.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara3.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara4.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara5.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara6.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara7.png',
      '/assets/images/flutter-projects/BHAI CHARA PIC/bhai-chara8.png',
    ],
  },
  {
    title: 'Spot Brighton',
    description: 'Discover the best spots in Brighton with this guide app.',
    images: [
      '/assets/images/flutter-projects/Spot-Brighton-SS/spot-brighton1.jpg',
      '/assets/images/flutter-projects/Spot-Brighton-SS/spot-brighton2.jpg',
      '/assets/images/flutter-projects/Spot-Brighton-SS/spot-brighton3.jpg',
      '/assets/images/flutter-projects/Spot-Brighton-SS/spot-brighton4.jpg',
      '/assets/images/flutter-projects/Spot-Brighton-SS/spot-brighton5.jpg',
    ],
  },
  {
    title: 'United Proposal',
    description: 'Streamline your proposal process with this efficient tool.',
    images: [
      '/assets/images/flutter-projects/United proposal/united-proposal1.png',
      '/assets/images/flutter-projects/United proposal/united-proposal2.png',
      '/assets/images/flutter-projects/United proposal/united-proposal3.png',
      '/assets/images/flutter-projects/United proposal/united-proposal4.png',
      '/assets/images/flutter-projects/United proposal/united-proposal5.png',
    ],
  },
  {
    title: 'Kamino',
    description: 'Innovative mobile solution for modern problems.',
    images: [
      '/assets/images/flutter-projects/kAMINO SS/Kamino SS/kamino1.png',
      '/assets/images/flutter-projects/kAMINO SS/Kamino SS/kamino2.png',
      '/assets/images/flutter-projects/kAMINO SS/Kamino SS/kamino3.png',
      '/assets/images/flutter-projects/kAMINO SS/Kamino SS/kamino4.png',
      '/assets/images/flutter-projects/kAMINO SS/Kamino SS/kamino5.png',
    ],
  },
  {
    title: 'Soccer Source',
    description: 'Soccer Source project.',
    images: [
      '/assets/images/flutter-projects/ soccer_source ss/soccer-source1.png',
      '/assets/images/flutter-projects/ soccer_source ss/soccer-source2.png',
      '/assets/images/flutter-projects/ soccer_source ss/soccer-source3.png',
      '/assets/images/flutter-projects/ soccer_source ss/soccer-source4.png',
      '/assets/images/flutter-projects/ soccer_source ss/soccer-source5.png',
      '/assets/images/flutter-projects/ soccer_source ss/soccer-source6.png',
      '/assets/images/flutter-projects/ soccer_source ss/soccer-source7.png',
      '/assets/images/flutter-projects/ soccer_source ss/soccer-source8.png',
      '/assets/images/flutter-projects/ soccer_source ss/soccer-source9.png',
    ],
  },
];

// Placeholder for Web projects (using one of the mobile screenshots for now as requested for dummy)
const dummyWebProjects = [
  {
    title: 'E-Commerce Dashboard',
    description: 'A comprehensive modern dashboard for managing sales and inventory.',
    images: ['/assets/images/flutter-projects/Fec-school/fec-school1.jpeg'], // Using existing as placeholder
  },
  {
    title: 'Portfolio Website',
    description: 'A high-performance portfolio website built with Next.js.',
    images: ['/assets/images/flutter-projects/Fec-school/fec-school2.jpeg'], // Using existing as placeholder
  }
];

// Placeholder for Desktop projects
const dummyDesktopProjects = [
  {
    title: 'System Optimizer',
    description: 'A utility tool for macOS to optimize system performance.',
    images: ['/assets/images/flutter-projects/kAMINO SS/Kamino SS/kamino1.png'], // Using existing as placeholder
  },
  {
    title: 'Inventory Manager Pro',
    description: 'Desktop application for managing large-scale warehouse inventory.',
    images: ['/assets/images/flutter-projects/kAMINO SS/Kamino SS/kamino2.png'], // Using existing as placeholder
  }
];

export const projectsData = {
  flutter: {
    mobile: dummyMobileProjects,
    web: dummyWebProjects,
    desktop: dummyDesktopProjects,
  },
  flutterflow: {
    mobile: dummyMobileProjects, // Duplicated as requested
    web: dummyWebProjects,
    desktop: dummyDesktopProjects,
  },
};
