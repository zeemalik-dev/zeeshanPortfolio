import Image from 'next/image';
import { experienceData } from '@/data/experience';

const Experience = () => {
  return (
    <section className="bg-white min-h-screen px-[2rem] py-[4rem] max-sm:min-h-[80vh] experience" id="experience">
      <h2 className="text-center text-[3.5rem] font-extrabold text-[rgb(0,41,55)] mb-[4rem] heading">
        <i className="fas fa-briefcase"></i> Experience
      </h2>

      <div className="relative max-w-[1200px] mx-auto mt-[2rem] timeline">
        {/* Timeline line */}
        <div className="absolute w-[6px] bg-[#020133] top-0 bottom-0 left-1/2 -ml-[3px] -z-[2] max-sm:left-[31px]"></div>

        {experienceData.map((exp, index) => (
          <div className={`p-[10px_40px] relative bg-inherit w-1/2 max-sm:w-full max-sm:pl-[70px] max-sm:pr-[25px] ${exp.position === 'left' ? 'left-0' : 'left-1/2 max-sm:left-0'} container ${exp.position}`} key={index}>
            {/* Timeline Circle */}
            <div className={`absolute w-[40px] h-[40px] bg-white border-[4px] border-[#0e0e30] top-[15px] rounded-full z-[100] flex items-center justify-center text-[#0e0e30] text-[1.2rem] max-sm:left-[15px] ${exp.position === 'left' ? 'right-[-20px]' : 'left-[-20px] max-sm:left-[15px]'}`}>
              <i className="fas fa-briefcase"></i>
            </div>

            {/* Arrow */}
            <div className={`absolute top-[22px] w-0 h-0 border-[10px] border-transparent z-[1] max-sm:left-[60px] max-sm:border-r-[#0e0e30] max-sm:border-l-transparent ${exp.position === 'left' ? 'right-[30px] border-l-[#0e0e30] border-r-0' : 'left-[30px] border-r-[#0e0e30] border-l-0'}`}></div>

            <div className="p-[20px_10px] bg-[#0e0e30] relative rounded-[6px] flex items-center gap-[1.3rem] text-[#e7efff] cursor-pointer hover:scale-[1.05] transition-transform duration-300 content">
              <div className="w-[64px] h-[64px] shrink-0 rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.3)] overflow-hidden bg-white flex justify-center items-center img-box">
                <Image
                  src={exp.logo}
                  className="w-full h-full object-cover rounded-full"
                  alt={exp.company}
                  width={64}
                  height={64}
                />
              </div>
              <div className="flex-1 flex flex-col items-start text-left text-box">
                <div className="text-[1.3rem] py-[0.5rem] tag">
                  <h2 className="text-[1.5rem] text-[#00d9ff] m-0 font-bold">{exp.company}</h2>
                </div>
                <div className="pb-[0.5rem] desc">
                  <h3 className="text-[1.5rem] font-semibold m-0">{exp.role}</h3>
                  <p className="text-[1.2rem] m-0">{exp.period}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-[4rem] morebtn">
        <a href="/experience" className="px-[3rem] py-[1.6rem] rounded-[0.5em] transition-all text-white bg-[#2506ad] shadow-[0px_5px_10px_rgba(48,68,247,0.6)] font-nunito hover:bg-[#1a047e] inline-flex items-center group btn">
          <span className="font-semibold text-[1.7rem] tracking-[0.1rem]">View All</span>
          <i className="fas fa-arrow-right ml-[0.3rem] text-[1.5rem] transition-all group-hover:translate-x-[5px]"></i>
        </a>
      </div>
    </section>
  );
};

export default Experience;
