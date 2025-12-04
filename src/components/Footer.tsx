import Link from 'next/link';
import { socialLinks } from '@/data/socials';

const Footer = () => {
  return (
    <section className="min-h-auto pt-0 bg-[#002147] px-[2rem] py-[2rem] footer">
      <div className="flex justify-center flex-wrap box-container">
        <div className="flex-[1_1_25rem] m-[2.5rem] max-sm:m-[1.5rem] box">
          <h3 className="text-[2.5rem] text-white pb-[1rem] font-normal">MD Zeeshan's Portfolio</h3>
          <p className="text-[1.5rem] text-[#ccc] py-[0.7rem] normal-case max-sm:p-[0.7rem]">
            Thanks for stopping by my personal portfolio! Stay connected on socials. <br /> <br /> Keep Growing 🚀. Connect
            with me on LinkedIn
          </p>
        </div>

        <div className="flex-[1_1_25rem] m-[2.5rem] max-sm:m-[1.5rem] box">
          <h3 className="text-[2.5rem] text-white pb-[1rem] font-normal">quick links</h3>
          <a href="#home" className="text-[1.5rem] text-[#eee] py-[0.3rem] block hover:text-[#ffae00]">
            <i className="fas fa-chevron-circle-right pr-[1rem] text-[#ffae00]"></i> home
          </a>
          <a href="#about" className="text-[1.5rem] text-[#eee] py-[0.3rem] block hover:text-[#ffae00]">
            <i className="fas fa-chevron-circle-right pr-[1rem] text-[#ffae00]"></i> about
          </a>
          <a href="#skills" className="text-[1.5rem] text-[#eee] py-[0.3rem] block hover:text-[#ffae00]">
            <i className="fas fa-chevron-circle-right pr-[1rem] text-[#ffae00]"></i> skills
          </a>
          <a href="#education" className="text-[1.5rem] text-[#eee] py-[0.3rem] block hover:text-[#ffae00]">
            <i className="fas fa-chevron-circle-right pr-[1rem] text-[#ffae00]"></i> education
          </a>
          <a href="#experience" className="text-[1.5rem] text-[#eee] py-[0.3rem] block hover:text-[#ffae00]">
            <i className="fas fa-chevron-circle-right pr-[1rem] text-[#ffae00]"></i> experience
          </a>
        </div>

        <div className="flex-[1_1_25rem] m-[2.5rem] max-sm:m-[1.5rem] box">
          <h3 className="text-[2.5rem] text-white pb-[1rem] font-normal">contact info</h3>
          <p className="text-[1.5rem] text-[#ccc] py-[0.7rem] normal-case max-sm:p-[0.7rem]">
            {' '}
            <i className="fas fa-phone pr-[1rem] text-[#ffae00]"></i>{' '}
            <a className="text-[1.5rem] text-[#eee] py-[0.3rem] inline hover:text-[#ffae00] boxA" href="tel:+923097325208">
              +92 309 732 5208
            </a>{' '}
          </p>
          <p className="text-[1.5rem] text-[#ccc] py-[0.7rem] normal-case max-sm:p-[0.7rem]">
            {' '}
            <i className="fas fa-envelope pr-[1rem] text-[#ffae00]"></i>{' '}
            <a className="text-[1.5rem] text-[#eee] py-[0.3rem] inline hover:text-[#ffae00] boxA" href="mailto:zeemalik0110@gmail.com" style={{ textTransform: 'none' }}>
              zeemalik0110@gmail.com
            </a>{' '}
          </p>
          <p className="text-[1.5rem] text-[#ccc] py-[0.7rem] normal-case max-sm:p-[0.7rem]">
            {' '}
            <i className="fas fa-map-marked-alt pr-[1rem] text-[#ffae00]"></i> Lahore, Pakistan
          </p>
          <div className="flex flex-wrap py-[1rem] share">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                className="h-[4rem] w-[4rem] p-[1rem] text-center rounded-[5rem] text-[1.7rem] mr-[1rem] transition-all bg-[#e6e6e6] text-[#02094b] hover:bg-transparent hover:scale-[0.98] hover:border-[0.1rem] hover:border-[#b4b2b2] hover:text-[#ffae00] max-sm:p-[1.2rem] flex justify-center items-center"
                aria-label={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <link.icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <h1 className="p-[1rem_0_0_0] text-center text-[1.5rem] font-nunito font-semibold text-white border-t-[0.1rem] border-[#fff3] credit">
        Designed with <i className="fa fa-heart mx-[0.3rem] text-[#e90606] animate-pulse"></i> by{' '}
        <a href="https://marslanmustafa.com" className="text-[#ffae00]"> Muhammad Arslan</a>
      </h1>
    </section>
  );
};

export default Footer;
