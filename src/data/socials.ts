import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { SiUpwork, SiFiverr, SiWhatsapp } from 'react-icons/si';
import { Globe } from 'lucide-react';
import { siteConfig } from './site';

export const socialLinks = [
  {
    name: 'LinkedIn',
    url: siteConfig.linkedinUrl,
    icon: FaLinkedin,
  },
  {
    name: 'GitHub',
    url: siteConfig.githubUrl,
    icon: FaGithub,
  },
  {
    name: 'DivineeSoft',
    url: siteConfig.companyUrl,
    icon: Globe,
  },
  {
    name: 'Upwork',
    url: 'https://www.upwork.com/freelancers/~01d8d332a61fe08ea5',
    icon: SiUpwork,
  },
  {
    name: 'Fiverr',
    url: 'https://www.fiverr.com/shani_129',
    icon: SiFiverr,
  },
  {
    name: 'WhatsApp',
    url: siteConfig.whatsappUrl,
    icon: SiWhatsapp,
  },
];
