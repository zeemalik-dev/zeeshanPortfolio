import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import { InquiryProvider } from '@/components/InquiryContext';
import IndustryExplorer from '@/components/IndustryExplorer';
import ProductEcosystem from '@/components/ProductEcosystem';
import ProcessJourney from '@/components/ProcessJourney';
import CaseStudies from '@/components/CaseStudies';
import Capabilities from '@/components/Capabilities';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <InquiryProvider>
      <Hero />
      <TrustStrip />
      <IndustryExplorer />
      <ProductEcosystem />
      <ProcessJourney />
      <CaseStudies />
      <Capabilities />
      <About />
      <Contact />
    </InquiryProvider>
  );
}
