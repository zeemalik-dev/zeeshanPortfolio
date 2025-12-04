import React from 'react';
import { skillsData } from '@/data/skills';

const Skills = () => {
  return (
    <section className="min-h-[70vh] bg-gradient-to-br from-[#003973] to-[#00b09b] px-[2rem] py-[4rem] flex flex-col items-center justify-center max-sm:p-[3rem_1rem] skills" id="skills">
      <h2 className="text-white text-center text-[2.5rem] mb-[2rem] max-md:text-[2rem] font-extrabold heading">
        <i className="fas fa-laptop-code"></i> Skills & <span className="text-[#00ffcc]">Abilities</span>
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[1.5rem] w-full max-w-[1100px] mt-[2rem] max-lg:grid-cols-[repeat(auto-fit,minmax(180px,1fr))] max-md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] max-sm:grid-cols-2 max-sm:gap-[1rem] containers">
        {skillsData.map((skill, index) => (
          <div className="group bg-[rgba(255,255,255,0.08)] text-white rounded-[1rem] p-[1.2rem_1.5rem] flex items-center justify-start gap-[1rem] transition-all duration-200 ease-out shadow-[0_4px_10px_rgba(0,0,0,0.25)] border border-[rgba(0,255,204,0.2)] hover:-translate-y-[5px] hover:bg-[rgba(0,255,204,0.1)] hover:shadow-[0_6px_15px_rgba(0,255,204,0.3)] max-sm:p-[0.8rem_1rem] max-sm:gap-[0.6rem] container" key={index}>
            <i className={`${skill.icon} text-[1.8rem] text-[#00ffcc] transition-colors duration-300 group-hover:text-[#4de1ff] max-sm:text-[1.4rem]`}></i>
            <span className="text-[1.1rem] font-medium font-poppins tracking-[0.5px] max-sm:text-[0.9rem]">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
