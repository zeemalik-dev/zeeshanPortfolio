'use client';

import Image from 'next/image';
import { LayoutGrid, ExternalLink, Github } from 'lucide-react';
import Reveal from '@/components/Reveal';

const gallery = [
  {
    image: "https://drive.google.com/uc?export=view&id=1XCkNyZ7aB2zREntvfn98E3WhJVjAKopZ",
    title: "Actimus App",
    description: "A robust mobile application for tracking and managing operational tasks with real-time syncing and offline capabilities.",
    tags: ["Flutter", "Provider", "Firebase Auth", "Cloud Firestore"],
    liveLink: "https://play.google.com/store/apps/details?id=com.actimus&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1DNK63aJPqahiJ4TUMo1UD4-I1PoKkiuH",
    title: "Barkat TV App",
    description: "A video streaming app built with a fluid UI, integrated with advanced video players and live stream APIs.",
    tags: ["Flutter", "Video Player", "REST API", "Dio"],
    liveLink: "https://play.google.com/store/apps/details?id=com.barkattv&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1nE_r9Kg2XHOh7XJ_F3MhAdu8TmNYY1A_",
    title: "Car Seat App",
    description: "An e-commerce mobile application allowing users to browse, customize, and purchase car seats from a dynamic catalog.",
    tags: ["FlutterFlow", "Stripe API", "Firebase Docs", "Custom Actions"],
    liveLink: "https://play.google.com/store/apps/details?id=com.carseat&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1RFyb-j4BYuXe7iURMwRwWZkcxG99Q03V",
    title: "Fleet Deals App",
    description: "Fleet management solution dealing with real-time location tracking, deals mapping, and driver scheduling.",
    tags: ["Flutter", "Google Maps API", "GetX", "FCM Messages"],
    liveLink: "https://play.google.com/store/apps/details?id=com.fleetdeals&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=19QGgdy8cEA_PAAyvcGG-4zhAO4ctwCtl",
    title: "Food Link App",
    description: "A comprehensive food delivery and reservation booking platform featuring rich animations and real-time order tracking.",
    tags: ["Flutter", "Riverpod", "Sockets", "Realtime DB"],
    liveLink: "https://play.google.com/store/apps/details?id=com.foodlink&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1Bhc3FBNQv4LEnEeABNQsyljJKcnubacP",
    title: "Kids Play App",
    description: "An interactive educational application for kids boasting bright UI, sound effects, and gamified learning chapters.",
    tags: ["Flutter", "Flame Engine", "AudioPlayers"],
    liveLink: "https://play.google.com/store/apps/details?id=com.kidsplay&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1WMUFVxgh8biQRvHdi5AWHQvOn4zwTTBH",
    title: "Medica Center App",
    description: "A healthcare portal to book appointments, manage medical records securely, and setup tele-medicine video calls.",
    tags: ["FlutterFlow", "Agora RTC", "Supabase", "Push Notifications"],
    liveLink: "https://play.google.com/store/apps/details?id=com.medicacenter&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=13o7W12ILGqDOnYCXtEelArjuu3MTb1Wd",
    title: "Memo-ri App",
    description: "A productivity tool using spaced-repetition algorithms to help users build habits and retain new information daily.",
    tags: ["Flutter", "Hive DB", "Local Notifications", "GetX"],
    liveLink: "https://play.google.com/store/apps/details?id=com.memori&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1fMZERv3GpgDXb8mp74njBvnsYv5hXN0F",
    title: "Next-Gen App",
    description: "A social networking cross-platform app tailored for modern digital creators focusing on high-speed media processing.",
    tags: ["Flutter", "FFmpeg", "GraphQL", "Riverpod"],
    liveLink: "https://play.google.com/store/apps/details?id=com.nextgen&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1QG5nT-7TTVCDzcJSgsnHK7HZ2p935rea",
    title: "Power Zone App",
    description: "A gym tracking and fitness application generating custom workout plans and charting performance metrics.",
    tags: ["FlutterFlow", "Firestore", "Chart.js", "Firebase Auth"],
    liveLink: "https://play.google.com/store/apps/details?id=com.powerzone&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1NDLSRLNMHbebVpndioLqzVwYyWKx5j-v",
    title: "Teel App",
    description: "A fast, privacy-centric messaging application offering end-to-end encrypted chats and disappearing messages.",
    tags: ["Flutter", "Provider", "WebSockets", "Sqflite"],
    liveLink: "https://play.google.com/store/apps/details?id=com.teel&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1B5iDKtRcIt1thwz8rhm2rAUWwIxZXf5a",
    title: "Temp Mail App",
    description: "An instant disposable email generator allowing users to protect their primary inbox from spam when signing up to services.",
    tags: ["Flutter", "REST API", "Dio", "Hive"],
    liveLink: "https://play.google.com/store/apps/details?id=com.tempmail&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1KoxOIYGBnPoEfPmfp8Xzd6DWXktDZsSs",
    title: "What&Event App",
    description: "A ticketing and event discovery app letting users buy QR code tickets and find interactive venue maps.",
    tags: ["Flutter", "Google Maps", "Stripe", "QR Flutter"],
    liveLink: "https://play.google.com/store/apps/details?id=com.whatevent&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1aAu2K7sVPtClsvsAxTfEnN0Qh7wHg3Yc",
    title: "Word Wave App",
    description: "A casual puzzle game built entirely in Flutter where players swipe letters to form words and progress through levels.",
    tags: ["Flutter", "Flame Engine", "Bloc", "Local Storage"],
    liveLink: "https://play.google.com/store/apps/details?id=com.wordwave&pcampaignid=web_share",
    codeLink: "#"
  }
];

const MoreProjects = ({ className }: { className?: string }) => {
  return (
    <section
      id="more-projects"
      className={`min-h-[50vh] bg-gradient-to-b from-background to-secondary/30 overflow-hidden ${className || ''}`}
    >
      <div className="mx-auto px-6 sm:px-10 lg:px-12 max-w-7xl">
        {/* HEADING */}
        <Reveal options={{ origin: 'top', distance: '20px' }}>
          <div className="text-center mb-12 space-y-4">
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
              options={{ origin: 'bottom', distance: '20px', delay: (index % 4) * 80, viewFactor: 0.05, reset: false }}
            >
              <div className="group glass-card rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 border border-primary/20 hover:border-primary/50 flex flex-col h-full shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition duration-500 z-10"></div>
                  <Image
                    src={item.image}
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
