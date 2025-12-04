'use client';

import { Laptop, Code } from 'lucide-react';
import { projectsData } from '@/data/projects';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Reveal from '@/components/Reveal';
import PhoneCard from '@/components/PhoneCard';

const Projects = () => {
  return (
    <section
      id="projects"
      // Background: Subtle gradient from dark secondary to background
      className="py-20 lg:py-28 min-h-screen bg-gradient-to-b from-secondary/30 to-background overflow-hidden"
    >
      <div className="container mx-auto px-6 sm:px-10 lg:px-12 max-w-7xl">

        {/* HEADING */}
        <Reveal options={{ origin: 'top', distance: '40px' }}>
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground inline-flex items-center gap-3 justify-center">
              <Laptop className="w-8 h-8 md:w-12 md:h-12 text-primary" />
              My <span className="text-primary">Projects</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Swipe through my latest mobile applications built with Flutter and FlutterFlow.
            </p>
          </div>
        </Reveal>

        {/* TABS & PROJECTS */}
        <Tabs defaultValue="flutter" className="w-full flex flex-col items-center">

          {/* TABS LIST (Pill Style) */}
          <Reveal options={{ origin: 'top', delay: 200 }}>
            <TabsList className="mb-16 bg-secondary/50 p-1.5 rounded-full border border-border h-auto gap-2">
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

          {/* FLUTTER PROJECTS */}
          <TabsContent value="flutter" className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-12 lg:gap-16 justify-items-center">
              {projectsData.flutter.map((project, index) => (
                <Reveal
                  key={index}
                  options={{ origin: 'bottom', distance: '50px', delay: index * 100 }}
                >
                  <PhoneCard project={project} />
                </Reveal>
              ))}
            </div>
          </TabsContent>

          {/* FLUTTERFLOW PROJECTS */}
          <TabsContent value="flutterflow" className="w-full">
            <Reveal options={{ origin: 'bottom', distance: '30px' }}>
              <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6 p-10 border-2 border-dashed border-border rounded-3xl bg-secondary/10">
                <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-muted-foreground">
                  <Code size={40} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Coming Soon...</h3>
                  <p className="text-muted-foreground mt-2">
                    Exciting FlutterFlow projects are currently in the works!
                  </p>
                </div>
              </div>
            </Reveal>
          </TabsContent>

        </Tabs>
      </div>
    </section>
  );
};

export default Projects;