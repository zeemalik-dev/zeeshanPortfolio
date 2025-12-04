import Image from 'next/image';
import { educationData } from '@/data/education';

const Education = () => {
  return (
    <section className="bg-[#e5ecfb] min-h-[80vh] px-[2rem] py-[4rem] education" id="education">
      <h1 className="text-center text-[3.5rem] font-extrabold text-[rgb(0,41,55)] mb-[2rem] heading">
        <i className="fas fa-graduation-cap"></i> My <span className="text-[#034d93]">Education</span>
      </h1>

      <p className="text-[1.5rem] text-center font-nunito font-semibold mt-[0.5rem] mb-[2rem] qoute">
        Education is not the learning of facts, but the training of the mind to think.
      </p>

      <div className="flex flex-wrap justify-center items-center flex-col gap-[2rem] box-container">
        {educationData.map((edu, index) => (
          <div className="flex flex-row w-[80%] rounded-[0.5rem] shadow-[0.2rem_0.5rem_1rem_rgba(0,0,0,0.2)] text-center relative overflow-hidden transition-all duration-300 bg-[#fcfcfc] min-h-[20rem] hover:scale-[1.03] hover:shadow-[1rem_0.5rem_1.2rem_rgba(0,0,0,0.3)] max-sm:flex-col max-sm:w-full box" key={index}>
            <div className="flex-[1_1_20rem] w-full flex justify-center items-center bg-[#fcfcfc] max-sm:h-[25rem] image">
              <Image
                draggable="false"
                src={edu.image}
                alt={edu.school}
                width={300}
                height={200}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="relative flex flex-col p-[1rem] flex-wrap flex-[1_1_70rem] max-sm:flex-none justify-center content">
              <h3 className="text-[2.5rem] text-[#012970] py-[0.5rem] font-semibold text-left ml-[1rem]">{edu.degree}</h3>
              <p className="text-[1.5rem] ml-[1rem] text-left">{edu.school}</p>
              <h4 className="text-[2rem] text-[rgb(34,109,0)] text-left m-[1rem] font-nunito font-bold">{edu.period}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
