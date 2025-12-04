'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section className="bg-[#e5ecfb] min-h-[60vh] px-[2rem] py-[4rem] max-md:min-h-[70vh] contact" id="contact">
      <h2 className="text-center text-[3.5rem] font-extrabold text-[rgb(0,41,55)] mb-[4rem] heading">
        <i className="fas fa-headset"></i> Get in <span className="text-[#034d93]">Touch</span>
      </h2>

      <div className="max-w-[1050px] w-full bg-white rounded-[1.5rem] m-[2rem_auto] shadow-[0_5px_10px_rgba(0,0,0,0.15)] max-md:m-[3rem_0_2rem_0] container">
        <div className="flex items-center justify-between p-[2.5rem_2rem] max-md:p-[18px_12px] content">
          <div className="max-w-[60%] ml-[4rem] max-md:hidden image-box">
            <Image
              draggable="false"
              src="/assets/images/contact1.png"
              alt="Contact"
              width={400}
              height={400}
              className="w-full h-[40rem] object-contain"
            />
          </div>
          <form id="contact-form" onSubmit={handleSubmit} className="w-[45%] mr-[3.5rem] max-md:w-full max-md:mr-0">
            <div className="flex flex-col justify-center form-group">
              <div className="h-[50px] flex relative m-[1rem] w-full field">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full h-full outline-none px-[16px] pl-[48px] text-[16px] font-poppins rounded-[5px] border border-[rgb(51,51,51)] bg-[#e5ecfb] focus:pl-[47px] focus:border-[2px] focus:border-[rgb(115,3,167)] peer"
                />
                <i className="fas fa-user absolute top-1/2 left-[18px] text-[rgb(51,51,51)] text-[17px] pointer-events-none -translate-y-1/2 transition-colors peer-focus:text-[rgb(115,3,167)]"></i>
              </div>
              <div className="h-[50px] flex relative m-[1rem] w-full field">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full h-full outline-none px-[16px] pl-[48px] text-[16px] font-poppins rounded-[5px] border border-[rgb(51,51,51)] bg-[#e5ecfb] focus:pl-[47px] focus:border-[2px] focus:border-[rgb(115,3,167)] peer"
                />
                <i className="fas fa-envelope absolute top-1/2 left-[18px] text-[rgb(51,51,51)] text-[17px] pointer-events-none -translate-y-1/2 transition-colors peer-focus:text-[rgb(115,3,167)]"></i>
              </div>
              <div className="h-[50px] flex relative m-[1rem] w-full field">
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full h-full outline-none px-[16px] pl-[48px] text-[16px] font-poppins rounded-[5px] border border-[rgb(51,51,51)] bg-[#e5ecfb] focus:pl-[47px] focus:border-[2px] focus:border-[rgb(115,3,167)] peer"
                />
                <i className="fas fa-phone-alt absolute top-1/2 left-[18px] text-[rgb(51,51,51)] text-[17px] pointer-events-none -translate-y-1/2 transition-colors peer-focus:text-[rgb(115,3,167)]"></i>
              </div>
              <div className="relative m-[1rem] w-full message">
                <textarea
                  placeholder="Message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full min-h-[130px] max-h-[230px] outline-none py-[12px] pr-[20px] pl-[48px] text-[16px] font-poppins rounded-[5px] border border-[rgb(51,51,51)] bg-[#e5ecfb] focus:pl-[47px] focus:border-[2px] focus:border-[rgb(115,3,167)] peer resize-none"
                ></textarea>
                <i className="fas fa-comment-dots absolute top-[25px] left-[15px] text-[rgb(51,51,51)] text-[20px] pointer-events-none transition-colors peer-focus:text-[rgb(115,3,167)]"></i>
              </div>
            </div>
            <div className="flex justify-end button-area">
              <Button type="submit" variant="portfolio" disabled={status === 'loading'} className="text-white text-[1.8rem] cursor-pointer rounded-[5px] px-[25px] py-[13px] bg-[#2506ad] shadow-[0px_5px_10px_rgba(48,68,247,0.6)] font-nunito hover:bg-[#421cecf5] h-auto">
                {status === 'loading' ? 'Sending...' : 'Submit'} <i className="fa fa-paper-plane ml-2"></i>
              </Button>
            </div>
            {status === 'success' && <p className="text-green-500 mt-2 text-center text-[1.4rem]">Message sent successfully!</p>}
            {status === 'error' && <p className="text-red-500 mt-2 text-center text-[1.4rem]">Failed to send message. Please try again.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
