'use client';

import { projectsData } from '@/data/projects';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProjectCard from '@/components/ProjectCard';

const Projects = () => {
  return (
    <section className="bg-gradient-to-b from-[#000031] to-[#00002c] min-h-screen pt-[4rem] px-[2rem] pb-[4rem] work" id="projects">
      <h2 className="text-white text-center text-[3.5rem] font-extrabold mb-[2rem] heading">
        <i className="fas fa-laptop-code"></i> My <span className="text-[#00d9ff]">Projects</span>
      </h2>

      <Tabs defaultValue="flutter" className="w-full flex flex-col items-center">
        <TabsList className="mb-8 bg-[#003344]/20 p-1 rounded-full flex gap-2 border border-[#00d9ff]/30 h-25">
          <TabsTrigger
            value="flutter"
            className="py-10"
          >
            Flutter
          </TabsTrigger>
          <TabsTrigger
            value="flutterflow"
            className="px-6 py-2 rounded-full text-white text-[1.2rem] font-medium transition-all
               hover:bg-[#00d9ff]/20 hover:text-[#00d9ff]
               data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00d9ff] data-[state=active]:to-[#008080] data-[state=active]:text-white shadow-sm"
          >
            FlutterFlow
          </TabsTrigger>
        </TabsList>


        <TabsContent value="flutter" className="w-full">
          <div className="flex flex-wrap justify-center gap-[3rem] box-container">
            {projectsData.flutter.map((project, index) => (
              <div key={index} className="flex flex-col items-center">
                <ProjectCard images={project.images} />
                <div className="mt-4 text-center">
                  <h3 className="text-[2rem] text-white font-bold mb-2">{project.title}</h3>
                  <div className="flex gap-4 justify-center">
                    {project.links.preview && (
                      <a href={project.links.preview} className="text-[#00d9ff] hover:text-white text-[1.4rem] transition-colors" target="_blank" rel="noopener noreferrer">
                        <i className="fas fa-eye mr-1"></i> Preview
                      </a>
                    )}
                    {project.links.appStore && (
                      <a href={project.links.appStore} className="text-[#00d9ff] hover:text-white text-[1.4rem] transition-colors" target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-apple mr-1"></i> App Store
                      </a>
                    )}
                    {project.links.playStore && (
                      <a href={project.links.playStore} className="text-[#00d9ff] hover:text-white text-[1.4rem] transition-colors" target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-google-play mr-1"></i> Play Store
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="flutterflow" className="w-full">
          <div className="h-[400px] flex items-center justify-center box-container">
            <p className="text-white text-[2rem] text-center w-full">Coming Soon...</p>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default Projects;

