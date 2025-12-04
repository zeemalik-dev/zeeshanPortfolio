'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

const About = () => {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tiltNode = tiltRef.current;
    if (tiltNode) {
      import('vanilla-tilt').then((VanillaTilt) => {
        VanillaTilt.default.init(tiltNode, {
          max: 8,
          speed: 400,
          glare: true,
          'max-glare': 1,
        });
      });
    }
  }, []);

  return (
    <section className="bg-white min-h-screen px-[9%] py-[2rem] about" id="about">
      <h2 className="text-[3.5rem] text-[rgb(0,41,55)] font-extrabold text-center">
        <i className="fas fa-user-alt"></i> About <span className="text-[#034d93]">Me</span>
      </h2>

      <div className="flex flex-row gap-[2rem] flex-wrap p-[4rem] max-sm:p-[0.5rem] max-sm:mb-[7rem] row">
        <div className="text-center flex-[1_1_35rem] max-sm:mt-[2rem] image">
          <div ref={tiltRef} className="block">
            <Image
              draggable="false"
              className="m-[4rem] w-[30rem] h-auto rounded-[5%] shadow-[0_5px_10px_rgba(0,0,0,0.6)] mix-blend-luminosity transition-all cursor-pointer hover:mix-blend-normal max-sm:w-[80%] max-sm:m-[0_auto]"
              src="/assets/images/profileImage.jpg"
              alt="Profile"
              width={300}
              height={300}
            />
          </div>
        </div>
        <div className="flex-[1_1_45rem] p-[3rem] max-sm:p-[1rem] content">
          <h3 className="text-[rgb(27,27,27)] text-[2.5rem] font-bold">I'm Muhammad Zeeshan Aslam</h3>
          <div className="text-[1.4rem] text-[#020133] font-semibold mt-[1rem]">Mobile Application Developer</div>
          <p className="text-[1.5rem] mt-[1.5rem] font-nunito font-semibold normal-case">
            I am a Mobile Application Developer based in Lahore, Pakistan. I am very passionate about improving my coding
            skills & developing applications & websites. I build Mobile Apps and Websites using Flutter and MERN Stack.
            Working for myself to improve my skills. Love to build Full-Stack clones.
          </p>

          <div className="flex flex-wrap gap-[1.5rem] font-nunito font-semibold max-sm:gap-0 mt-4">
            <div className="flex flex-col gap-2">
              <p className="normal-case text-[1.5rem]">
                <span className="text-accent"> email : </span> zeemalik0110@gmail.com
              </p>
              <p className="normal-case text-[1.5rem]">
                <span className="text-accent"> place : </span> Lahore, Pakistan
              </p>
            </div>
          </div>

          <div className="mt-[6rem] resumebtn">
            <a href="#" className="px-[3rem] py-[1.7rem] rounded-[0.5em] transition-all text-white bg-[#004d80] shadow-[0px_5px_10px_#004d8799] font-nunito hover:bg-[#1a047e] inline-flex items-center group btn">
              <span className="font-semibold text-[1.8rem] tracking-[0.1rem]">Resume</span>
              <i className="fas fa-chevron-right ml-[0.3rem] text-[1.2rem] transition-all group-hover:translate-x-[5px]"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
