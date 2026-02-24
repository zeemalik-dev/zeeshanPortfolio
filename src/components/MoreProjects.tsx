'use client';

import Image from 'next/image';
import { LayoutGrid, ExternalLink, Github } from 'lucide-react';
import Reveal from '@/components/Reveal';

const galleryData = [
  { image: "https://drive.google.com/uc?export=view&id=1XCkNyZ7aB2zREntvfn98E3WhJVjAKopZ", title: "Actimus App" },
  { image: "https://drive.google.com/uc?export=view&id=1DNK63aJPqahiJ4TUMo1UD4-I1PoKkiuH", title: "Barkat TV App" },
  { image: "https://drive.google.com/uc?export=view&id=1nE_r9Kg2XHOh7XJ_F3MhAdu8TmNYY1A_", title: "Car Seat App" },
  { image: "https://drive.google.com/uc?export=view&id=1RFyb-j4BYuXe7iURMwRwWZkcxG99Q03V", title: "Fleet Deals App" },
  { image: "https://drive.google.com/uc?export=view&id=19QGgdy8cEA_PAAyvcGG-4zhAO4ctwCtl", title: "Food Link App" },
  { image: "https://drive.google.com/uc?export=view&id=1Bhc3FBNQv4LEnEeABNQsyljJKcnubacP", title: "Kids Play App" },
  { image: "https://drive.google.com/uc?export=view&id=1WMUFVxgh8biQRvHdi5AWHQvOn4zwTTBH", title: "Medica Center App" },
  { image: "https://drive.google.com/uc?export=view&id=13o7W12ILGqDOnYCXtEelArjuu3MTb1Wd", title: "Memo-ri App" },
  { image: "https://drive.google.com/uc?export=view&id=1fMZERv3GpgDXb8mp74njBvnsYv5hXN0F", title: "Next-Gen App" },
  { image: "https://drive.google.com/uc?export=view&id=1QG5nT-7TTVCDzcJSgsnHK7HZ2p935rea", title: "Power Zone App" },
  { image: "https://drive.google.com/uc?export=view&id=1NDLSRLNMHbebVpndioLqzVwYyWKx5j-v", title: "Teel App" },
  { image: "https://drive.google.com/uc?export=view&id=1B5iDKtRcIt1thwz8rhm2rAUWwIxZXf5a", title: "Temp Mail App" },
  { image: "https://drive.google.com/uc?export=view&id=1KoxOIYGBnPoEfPmfp8Xzd6DWXktDZsSs", title: "What&Event App" },
  { image: "https://drive.google.com/uc?export=view&id=1aAu2K7sVPtClsvsAxTfEnN0Qh7wHg3Yc", title: "Word Wave App" }
];

const gallery = galleryData.map((item) => ({
  title: item.title,
  description: "Flutter app for teachers to manage student records, mark attendance, upload exam results, and notify daily diary.",
  images: item.image,
  tags: ["Flutter", "Firebase", "APIs Integration", "Push Notifications"],
  liveLink: "https://play.google.com/store/apps/details?id=com.bkmc_teacher&pcampaignid=web_share",
  codeLink: "#"
}));

const MoreProjects = () => {
  return (
    <section
      id="more-projects"
      className="py-10 lg:py-16 bg-background overflow-hidden"
    >
      <div className="mx-auto px-6 sm:px-10 lg:px-12 max-w-7xl">
        <Reveal options={{ origin: 'top', distance: '2px' }}>
          <div className="text-center mb-10 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground inline-flex items-center gap-3 justify-center">
              <LayoutGrid className="w-8 h-8 md:w-12 md:h-12 text-primary" />
              More To <span className="text-primary">View</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A collection of additional interfaces and project highlights.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {gallery.map((item, index) => (
            <Reveal
              key={item.title}
              options={{ origin: 'bottom', distance: '30px', delay: (index % 4) * 100 }}
            >
              <div className="group glass-card rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 border border-primary/20 hover:border-primary/50 flex flex-col h-full shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition duration-500 z-10"></div>
                  <Image
                    src={item.images}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 opacity-80 group-hover:opacity-100"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition">{item.title}</h3>
                  <p className="text-muted-foreground text-justify text-sm leading-relaxed mb-6 flex-1">{item.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-xs font-semibold px-3 py-1 bg-primary/10 text-primary rounded-full border border-primary/20">{tag}</span>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-auto">
                    <a href={item.liveLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2 w-full bg-primary hover:bg-primary/80 text-primary-foreground font-bold rounded-lg group-hover:shadow-[0_0_15px_rgba(var(--primary),0.3)] transition-all">
                        <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" /> Live
                      </button>
                    </a>
                    <a href={item.codeLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium disabled:pointer-events-none disabled:opacity-50 border shadow-xs h-9 px-4 py-2 w-full border-primary/30 text-primary hover:text-primary-foreground hover:bg-primary hover:border-primary bg-transparent rounded-lg transition-all duration-300">
                        <Github className="mr-2 h-4 w-4" aria-hidden="true" /> Code
                      </button>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MoreProjects;
