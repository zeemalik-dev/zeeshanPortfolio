'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Headset, User, Mail, Phone, MessageSquare, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button'; // Ensure this path is correct
import Reveal from './Reveal';

const Contact = ({ className }: { className?: string }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
        // Reset success message after 5 seconds
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className={`bg-background relative overflow-hidden ${className || ''}`}>
      <div className="mx-auto px-6 sm:px-10 lg:px-12 max-w-6xl">

        {/* HEADING */}
        <Reveal options={{ origin: 'top', distance: '20px' }}>
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground inline-flex items-center gap-3 justify-center">
              <Headset className="w-8 h-8 md:w-12 md:h-12 text-primary" />
              Get In <span className="text-primary">Touch</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have a project in mind or want to discuss mobile app development? I'm just a message away!
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 md:gap-12 lg:gap-20 items-center">

          {/* LEFT: IMAGE ILLUSTRATION */}
          <Reveal options={{ origin: 'left', duration: 1000 }} className="flex justify-center">
            <div className="relative w-full max-w-[500px] aspect-square md:block hidden">
              {/* Blob Background */}
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>

              <Image
                draggable="false"
                src="/assets/images/contact1.png"
                alt="Contact Illustration"
                fill
                className="object-contain relative z-10 drop-shadow-2xl animate-float"
              />
            </div>
          </Reveal>

          {/* RIGHT: CONTACT FORM */}
          <Reveal options={{ origin: 'right', delay: 200 }}>
            <div className="bg-secondary/20 p-8 sm:p-10 rounded-3xl border border-primary/10 shadow-lg shadow-primary/5">

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* NAME INPUT */}
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                    <User size={20} />
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 bg-background border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* EMAIL INPUT */}
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                    <Mail size={20} />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 bg-background border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* PHONE INPUT */}
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                    <Phone size={20} />
                  </div>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 bg-background border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* MESSAGE INPUT */}
                <div className="relative">
                  <div className="absolute left-4 top-4 text-muted-foreground">
                    <MessageSquare size={20} />
                  </div>
                  <textarea
                    name="message"
                    placeholder="Message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 bg-background border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50 resize-none"
                  ></textarea>
                </div>

                {/* SUBMIT BUTTON */}
                <div>
                  <Button
                    type="submit"
                    // REMOVED variant="portfolio" - this fixes the error
                    disabled={status === 'loading'}
                    // Using className for styling instead
                    className="w-full py-6 text-lg font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
                  >
                    {status === 'loading' ? (
                      <span className="flex items-center gap-2">Sending...</span>
                    ) : (
                      <span className="flex items-center gap-2">Submit <Send size={18} /></span>
                    )}
                  </Button>
                </div>

                {/* STATUS MESSAGES */}
                {status === 'success' && (
                  <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-lg animate-in fade-in slide-in-from-bottom-2">
                    <CheckCircle2 size={20} />
                    <p className="font-medium">Message sent successfully!</p>
                  </div>
                )}

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-600 bg-red-50 dark:bg-red-900/20 p-4 rounded-lg animate-in fade-in slide-in-from-bottom-2">
                    <AlertCircle size={20} />
                    <p className="font-medium">Failed to send. Please try again.</p>
                  </div>
                )}

              </form>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default Contact;