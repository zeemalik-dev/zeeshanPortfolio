import { FaLinkedin, FaGithub, FaFacebook, FaInstagram } from 'react-icons/fa';
import { SiUpwork, SiFiverr, SiWhatsapp } from 'react-icons/si';

export const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/md-zeeshan-aslam-0749a7252/',
    icon: FaLinkedin,
    class: 'linkedin',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/zeeshandevsinn',
    icon: FaGithub,
    class: 'github',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/XtylishMAlik.Zeeshan.',
    icon: FaFacebook,
    class: 'facebook',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/mr_nobii_47/',
    icon: FaInstagram,
    class: 'instagram',
  },
  {
    name: 'Upwork',
    url: 'https://upwork.com', // Placeholder as per request
    icon: SiUpwork,
    class: 'upwork',
  },
  {
    name: 'Fiverr',
    url: 'https://fiverr.com', // Placeholder as per request
    icon: SiFiverr,
    class: 'fiverr',
  },
  {
    name: "WhatsApp",
    // Format: https://wa.me/<number> (No +, no spaces, strictly digits)
    url: "https://wa.me/923097325208",
    icon: SiWhatsapp,
  },
];
