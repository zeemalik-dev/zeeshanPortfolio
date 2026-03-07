'use client';

import Image from 'next/image';
import { LayoutGrid, ExternalLink, Github, Laptop } from 'lucide-react';
import Reveal from '@/components/Reveal';

const gallery = [
  {
    image: "https://drive.google.com/uc?export=view&id=1XCkNyZ7aB2zREntvfn98E3WhJVjAKopZ",
    title: "Barkat TV App",
    description: "Enterprise-grade operational dashboard with real-time task syncing, offline-first architecture using Drift, and role-based access control. Implements Clean Architecture with BLoC for state management and Firebase Remote Config for dynamic feature toggles.",
    tags: ["Flutter", "BLoC", "Clean Architecture", "Drift", "Firebase Auth", "Cloud Firestore", "Remote Config"],
    liveLink: "https://play.google.com/store/apps/details?id=com.actimus&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1DNK63aJPqahiJ4TUMo1UD4-I1PoKkiuH",
    title: "Actimus App",
    description: "High-performance video streaming platform with custom video player controls, HLS/DASH support, and offline download manager. Built with MVVM architecture, Dio interceptors for token refresh, and background playback with audio session handling.",
    tags: ["Flutter", "MVVM", "Video Player", "Dio", "HLS", "Download Manager", "Background Audio"],
    liveLink: "https://play.google.com/store/apps/details?id=com.barkattv&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1nE_r9Kg2XHOh7XJ_F3MhAdu8TmNYY1A_",
    title: "Car Seat App",
    description: "Feature-rich e-commerce solution with 3D product configurator, Stripe Connect for multi-vendor payments, and real-time inventory management. Leveraged Riverpod for state and custom platform channels for native payment integrations.",
    tags: ["Flutter", "Riverpod", "Stripe Connect", "3D Rendering", "Platform Channels", "Firebase", "Inventory Management"],
    liveLink: "https://play.google.com/store/apps/details?id=com.carseat&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1RFyb-j4BYuXe7iURMwRwWZkcxG99Q03V",
    title: "Fleet Deals App",
    description: "Complex fleet management system with real-time geofencing, optimized route planning using Google Maps Navigation SDK, and driver behavior analytics. Built with GetX for high-performance reactivity and FCM for push notifications with data-only messages.",
    tags: ["Flutter", "GetX", "Google Maps SDK", "Geofencing", "FCM", "Real-time Tracking", "Analytics"],
    liveLink: "https://play.google.com/store/apps/details?id=com.fleetdeals&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=19QGgdy8cEA_PAAyvcGG-4zhAO4ctwCtl",
    title: "Food Link App",
    description: "Full-cycle food delivery platform with live order tracking via WebSockets, dynamic pricing engine, and restaurant dashboard. Implements BLoC with Freezed for immutable states, Firebase Realtime DB for live location, and Stripe for payment splitting.",
    tags: ["Flutter", "BLoC", "Freezed", "WebSockets", "Realtime DB", "Stripe", "Dynamic Pricing"],
    liveLink: "https://play.google.com/store/apps/details?id=com.foodlink&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1Bhc3FBNQv4LEnEeABNQsyljJKcnubacP",
    title: "Kids Play App",
    description: "Educational gaming suite with Flame Engine for custom mini-games, progress tracking using shared preferences, and parental gate with biometric authentication. Features animated characters and adaptive difficulty using cubit state management.",
    tags: ["Flutter", "Flame Engine", "Cubit", "Biometric Auth", "Shared Preferences", "Game Development", "Animation"],
    liveLink: "https://play.google.com/store/apps/details?id=com.kidsplay&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1WMUFVxgh8biQRvHdi5AWHQvOn4zwTTBH",
    title: "Medica Center App",
    description: "HIPAA-compliant healthcare platform with Agora video calls, end-to-end encryption for medical records, and appointment scheduling with calendar sync. Built with Clean Architecture, Supabase for real-time subscriptions, and secure local storage with Hive.",
    tags: ["Flutter", "Clean Architecture", "Agora RTC", "Supabase", "Hive", "End-to-End Encryption", "Calendar Sync"],
    liveLink: "https://play.google.com/store/apps/details?id=com.medicacenter&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=13o7W12ILGqDOnYCXtEelArjuu3MTb1Wd",
    title: "Memo-ri App",
    description: "Advanced habit tracker using spaced repetition algorithm (SM-2) with local notifications and detailed progress charts. Implements MVC pattern with GetIt for dependency injection, sqflite for complex queries, and background fetch for daily reminders.",
    tags: ["Flutter", "MVC", "GetIt", "sqflite", "Local Notifications", "Background Fetch", "Charting"],
    liveLink: "https://play.google.com/store/apps/details?id=com.memori&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1fMZERv3GpgDXb8mp74njBvnsYv5hXN0F",
    title: "Next-Gen App",
    description: "Creator-centric social platform with FFmpeg for video trimming/filters, GraphQL federation for unified feeds, and offline draft support. Uses Riverpod for declarative state management, and WebSockets for real-time engagement metrics.",
    tags: ["Flutter", "Riverpod", "FFmpeg", "GraphQL", "WebSockets", "Video Processing", "Offline Storage"],
    liveLink: "https://play.google.com/store/apps/details?id=com.nextgen&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1QG5nT-7TTVCDzcJSgsnHK7HZ2p935rea",
    title: "Power Zone App",
    description: "AI-powered fitness tracker with custom workout generation based on user progress, wearOS integration, and social challenges. Built with Bloc for complex state, Firestore for real-time leaderboards, and in-app purchases for premium plans.",
    tags: ["Flutter", "Bloc", "Firestore", "WearOS", "In-App Purchase", "AI Workout", "Social Features"],
    liveLink: "https://play.google.com/store/apps/details?id=com.powerzone&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1NDLSRLNMHbebVpndioLqzVwYyWKx5j-v",
    title: "Teel App",
    description: "Privacy-first messenger with Signal protocol implementation, disappearing messages, and local backup encryption. Built with BLoC, WebSockets for low-latency delivery, and sqflite for encrypted local storage with SQLCipher.",
    tags: ["Flutter", "BLoC", "WebSockets", "SQLCipher", "Signal Protocol", "End-to-End Encryption", "Local Backup"],
    liveLink: "https://play.google.com/store/apps/details?id=com.teel&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1B5iDKtRcIt1thwz8rhm2rAUWwIxZXf5a",
    title: "Temp Mail App",
    description: "Sophisticated disposable email client with multiple domain support, attachment preview, and push notifications for incoming mail. Implements MVC with Dio for API orchestration, Hive for fast caching, and background isolates for email polling.",
    tags: ["Flutter", "MVC", "Dio", "Hive", "Push Notifications", "Background Isolates", "Email Parsing"],
    liveLink: "https://play.google.com/store/apps/details?id=com.tempmail&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1KoxOIYGBnPoEfPmfp8Xzd6DWXktDZsSs",
    title: "What&Event App",
    description: "End-to-end event management platform with QR code ticketing, interactive venue maps, and social sharing features. Built with Clean Architecture, Google Maps for indoor mapping, Stripe for payments, and real-time seat selection using Firestore.",
    tags: ["Flutter", "Clean Architecture", "Google Maps", "Stripe", "QR Code", "Firestore", "Indoor Mapping"],
    liveLink: "https://play.google.com/store/apps/details?id=com.whatevent&pcampaignid=web_share",
    codeLink: "#"
  },
  {
    image: "https://drive.google.com/uc?export=view&id=1aAu2K7sVPtClsvsAxTfEnN0Qh7wHg3Yc",
    title: "Word Wave App",
    description: "Addictive word puzzle game with 2000+ levels, daily challenges, and competitive leaderboards. Built with Flame Engine for smooth animations, Bloc for game state persistence, and in-app purchases for hint packages and unlimited play.",
    tags: ["Flutter", "Flame Engine", "Bloc", "Local Storage", "In-App Purchase", "Leaderboards", "Game Logic"],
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
        <Reveal options={{ origin: 'top', distance: '40px' }}>
          <div className="text-center mb-10 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground inline-flex items-center gap-3 justify-center">
              <Laptop className="w-8 h-8 md:w-12 md:h-12 text-primary" />
              My <span className="text-primary">Projects</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Swipe through my latest applications built with Flutter and FlutterFlow.
            </p>
          </div>
        </Reveal>
        {/* <Reveal options={{ origin: 'top', distance: '20px' }}>
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground inline-flex items-center gap-3 justify-center">
              <LayoutGrid className="w-8 h-8 md:w-12 md:h-12 text-primary" />
              More To <span className="text-primary">View</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A collection of additional interfaces and project highlights.
            </p>
          </div>
        </Reveal> */}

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
                  {/* <div className="flex gap-4 mt-auto">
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
                  </div> */}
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
