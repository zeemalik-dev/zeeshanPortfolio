'use client';

import { useState } from 'react';
import { Laptop, Code, Smartphone, Monitor, LayoutTemplate } from 'lucide-react';
import { projectsData, projectsConfig } from '@/data/projects';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Reveal from '@/components/Reveal';
import PhoneCard from '@/components/PhoneCard';
import BrowserCard from '@/components/BrowserCard';
import LaptopCard from '@/components/LaptopCard';

type TechType = 'flutter' | 'flutterflow';
type PlatformType = 'mobile' | 'web' | 'desktop';

const Projects = () => {
  const [activeTab, setActiveTab] = useState<TechType>('flutter');
  const [activeSubTab, setActiveSubTab] = useState<PlatformType>('mobile');

  // Helper to get available platforms for current tech
  const getAvailablePlatforms = (tech: TechType) => {
    const config = projectsConfig[tech];
    return (Object.keys(config) as PlatformType[]).filter(p => config[p]);
  };

  const currentProjects = projectsData[activeTab][activeSubTab];
  const availablePlatforms = getAvailablePlatforms(activeTab);

  const handleTabChange = (value: string) => {
    setActiveTab(value as TechType);
    // Reset sub-tab to first available or default to mobile
    const newPlatforms = getAvailablePlatforms(value as TechType);
    if (newPlatforms.length > 0) {
      setActiveSubTab(newPlatforms[0]);
    }
  };

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 min-h-screen bg-gradient-to-b from-secondary/30 to-background overflow-hidden"
    >
      <div className="container mx-auto px-6 sm:px-10 lg:px-12 max-w-7xl">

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

        {/* MAIN TABS (Technology) */}
        <Tabs
          value={activeTab}
          onValueChange={handleTabChange}
          className="w-full flex flex-col items-center"
        >
          <Reveal options={{ origin: 'top', delay: 200 }}>
            <TabsList className="mb-8 bg-secondary/50 p-1.5 rounded-full border border-border h-auto gap-2">
              <TabsTrigger
                value="flutter"
                className="
                  px-8 py-3 rounded-full text-base font-medium transition-all
                  data-[state=active]:bg-primary data-[state=active]:text-primary-foreground 
                  data-[state=active]:shadow-lg data-[state=active]:shadow-primary/25
                  text-muted-foreground hover:text-foreground
                "
              >
                Flutter
              </TabsTrigger>
              <TabsTrigger
                value="flutterflow"
                className="
                  px-8 py-3 rounded-full text-base font-medium transition-all
                  data-[state=active]:bg-primary data-[state=active]:text-primary-foreground 
                  data-[state=active]:shadow-lg data-[state=active]:shadow-primary/25
                  text-muted-foreground hover:text-foreground
                "
              >
                FlutterFlow
              </TabsTrigger>
            </TabsList>
          </Reveal>

          {/* SUB TABS (Platform) - Only show if there are platforms enabled */}
          {availablePlatforms.length > 0 && (
            <Reveal options={{ origin: 'top', delay: 300 }}>
              <div className="flex bg-secondary/30 p-1 rounded-xl mb-12 gap-1">
                {/* Mobile Tab */}
                {projectsConfig[activeTab].mobile && (
                  <button
                    onClick={() => setActiveSubTab('mobile')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeSubTab === 'mobile'
                        ? 'bg-background text-foreground shadow-sm ring-1 ring-border'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                      }`}
                  >
                    <Smartphone size={16} />
                    Mobile App
                  </button>
                )}

                {/* Web Tab */}
                {projectsConfig[activeTab].web && (
                  <button
                    onClick={() => setActiveSubTab('web')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeSubTab === 'web'
                        ? 'bg-background text-foreground shadow-sm ring-1 ring-border'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                      }`}
                  >
                    <LayoutTemplate size={16} />
                    Web App
                  </button>
                )}

                {/* Desktop Tab */}
                {projectsConfig[activeTab].desktop && (
                  <button
                    onClick={() => setActiveSubTab('desktop')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeSubTab === 'desktop'
                        ? 'bg-background text-foreground shadow-sm ring-1 ring-border'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                      }`}
                  >
                    <Monitor size={16} />
                    Desktop App
                  </button>
                )}
              </div>
            </Reveal>
          )}

          {/* CONTENT GRID */}
          <div className="w-full">
            {currentProjects && currentProjects.length > 0 ? (
              <div
                className={`grid gap-12 lg:gap-16 justify-items-center ${activeSubTab === 'mobile'
                    ? 'grid-cols-1 lg:grid-cols-2 xl:grid-cols-3' // Mobile: up to 3 cols
                    : 'grid-cols-1 lg:grid-cols-2 max-w-5xl mx-auto' // Desktop/Web: Max 2 cols (2x2)
                  }`}
              >
                {currentProjects.map((project, index) => (
                  <Reveal
                    key={index}
                    options={{ origin: 'bottom', distance: '50px', delay: index * 100 }}
                    // Ensure full width usage for browser/laptop cards in their grid cells
                    className={activeSubTab !== 'mobile' ? 'w-full' : ''}
                  >
                    {activeSubTab === 'mobile' && <PhoneCard project={project} />}
                    {activeSubTab === 'web' && <BrowserCard project={project} />}
                    {activeSubTab === 'desktop' && <LaptopCard project={project} />}
                  </Reveal>
                ))}
              </div>
            ) : (
              // EMPTY STATE
              <Reveal options={{ origin: 'bottom', distance: '30px' }}>
                <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6 p-10 border-2 border-dashed border-border rounded-3xl bg-secondary/10 w-full max-w-2xl mx-auto">
                  <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-muted-foreground">
                    <Code size={40} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">Coming Soon...</h3>
                    <p className="text-muted-foreground mt-2">
                      No {activeSubTab} projects added for {activeTab === 'flutter' ? 'Flutter' : 'FlutterFlow'} yet. <br /> Check back later!
                    </p>
                  </div>
                </div>
              </Reveal>
            )}
          </div>

        </Tabs>
      </div>
    </section>
  );
};

export default Projects;