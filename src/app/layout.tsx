import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { siteConfig } from '@/data/site';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display-sans',
  display: 'swap',
});

const metaTitle = 'Zeeshan Malik — Senior Mobile & Full-Stack Product Engineer';
const metaDescription =
  'Senior Mobile & Full-Stack Product Engineer and Founder of DivineeSoft Technologies. Helping founders and businesses build production-ready mobile apps, SaaS platforms, and AI-enabled digital products from architecture to launch.';

export const viewport: Viewport = {
  themeColor: '#0B0E14',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: metaTitle,
    template: '%s | Zeeshan Malik',
  },
  description: metaDescription,
  keywords: [
    'Zeeshan Malik',
    'Muhammad Zeeshan Aslam',
    'Mobile App Development',
    'SaaS Product Development',
    'Flutter App Development',
    'iOS and Android Development',
    'MVP Development',
    'Full-Stack Product Engineer',
    'AI Application Development',
    'DivineeSoft Technologies',
  ],
  authors: [{ name: 'Zeeshan Malik', url: siteConfig.siteUrl }],
  creator: 'Zeeshan Malik',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/assets/images/favicon.png',
    apple: '/assets/images/favicon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.siteUrl,
    siteName: 'Zeeshan Malik — Product Engineering',
    title: metaTitle,
    description: metaDescription,
    images: [
      {
        url: siteConfig.portraitPath,
        width: 750,
        height: 1003,
        alt: 'Zeeshan Malik — Senior Mobile & Full-Stack Product Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: metaTitle,
    description: metaDescription,
    images: [siteConfig.portraitPath],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteConfig.siteUrl}/#person`,
        name: siteConfig.brandName,
        alternateName: siteConfig.legalName,
        jobTitle: siteConfig.primaryRole,
        worksFor: {
          '@type': 'Organization',
          name: 'DivineeSoft Technologies',
          url: siteConfig.companyUrl,
        },
        url: siteConfig.siteUrl,
        image: `${siteConfig.siteUrl}${siteConfig.portraitPath}`,
        email: `mailto:${siteConfig.email}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lahore',
          addressCountry: 'PK',
        },
        sameAs: [
          siteConfig.linkedinUrl,
          siteConfig.githubUrl,
          siteConfig.companyUrl,
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${siteConfig.siteUrl}/#service`,
        name: 'Zeeshan Malik — Digital Product Engineering',
        provider: { '@id': `${siteConfig.siteUrl}/#person` },
        url: siteConfig.siteUrl,
        areaServed: ['US', 'UK', 'EU', 'Middle East', 'Worldwide'],
        serviceType: [
          'Mobile App Development',
          'SaaS Product Development',
          'Flutter App Development',
          'MVP Engineering',
          'Full-Stack & AI Product Integration',
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-[#0B0E14] text-[#F5F7FA] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#0A4BF1] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="overflow-x-clip">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
