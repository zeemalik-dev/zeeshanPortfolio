'use client';

import { useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { industriesData } from '@/data/industries';
import { siteConfig } from '@/data/site';
import { useInquiry } from './InquiryContext';
import Socials from './Socials';
import Reveal from './Reveal';

const PRODUCT_TYPES = [
  'Mobile App (iOS & Android)',
  'Web / SaaS Platform',
  'Connected Mobile + Web + API Ecosystem',
  'AI / Voice & Workflow Automation',
  'MVP Scoping & Technical Architecture',
];

const BUDGET_RANGES = [
  'Under $3,000 (Focused MVP / Audit)',
  '$3,000 – $8,000',
  '$8,000 – $20,000',
  '$20,000+ (Full Ecosystem)',
  'Prefer to discuss after discovery',
];

const TIMELINES = [
  'Urgent (2–4 weeks)',
  '1–2 months',
  '2–4 months',
  'Flexible / Ongoing Partnership',
];

export default function Contact() {
  const { selectedIndustry, setSelectedIndustry } = useInquiry();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    productType: PRODUCT_TYPES[0],
    budget: BUDGET_RANGES[4],
    timeline: TIMELINES[1],
    message: '',
    website: '', // honeypot
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === 'industry') {
      setSelectedIndustry(value);
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setFeedbackMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, industry: selectedIndustry }),
      });

      const data = (await res.json().catch(() => ({}))) as { message?: string };

      if (res.ok) {
        setStatus('success');
        setFeedbackMsg(
          'Your project inquiry has been received. I typically respond within one business day.'
        );
        setFormData((prev) => ({
          ...prev,
          name: '',
          email: '',
          company: '',
          message: '',
          website: '',
        }));
      } else {
        setStatus('error');
        setFeedbackMsg(
          data.message || 'Unable to submit right now. Please reach out via email or WhatsApp.'
        );
      }
    } catch {
      setStatus('error');
      setFeedbackMsg('Network error while sending. Please reach out via email or WhatsApp.');
    }
  };

  return (
    <section id="contact" className="relative bg-[#0B0E14] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* LEFT: Direct Conversion & Discovery Channels */}
            <div className="min-w-0 lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7DA7FF]">
                  Start a Conversation
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
                  Let&apos;s Build Your Product
                </h2>
                <p className="text-base leading-relaxed text-[#A4ADBD]">
                  Share what you are building, your target launch window, and where you need
                  engineering ownership. You will get a direct, practical response—not a sales
                  script.
                </p>
              </div>

              <div className="rounded-2xl border border-[#263248] bg-[#151B27] p-5 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA7FF]">
                  Direct Channels
                </p>

                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#245BDB]/60 bg-[#101A33] p-4 hover:border-[#7DA7FF] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A4BF1] text-[#F5F7FA]">
                      <Calendar className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#F5F7FA]">
                        Schedule a Discovery Call
                      </p>
                      <p className="text-xs text-[#A4ADBD]">
                        Message directly on WhatsApp to pick a time
                      </p>
                    </div>
                  </div>
                  <MessageSquare className="h-4 w-4 text-[#7DA7FF]" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 rounded-xl border border-[#263248] bg-[#0B0E14] p-4 hover:border-[#245BDB] transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#263248] bg-[#151B27] text-[#7DA7FF]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#A4ADBD]">
                      Verified Email
                    </p>
                    <p className="text-sm font-medium text-[#F5F7FA]">{siteConfig.email}</p>
                  </div>
                </a>

                <div className="pt-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A4ADBD] mb-3">
                    Verified Profiles
                  </p>
                  <Socials />
                </div>
              </div>
            </div>

            {/* RIGHT: Project Inquiry Form */}
            <div className="min-w-0 lg:col-span-7">
              <div className="rounded-2xl border border-[#263248] bg-[#151B27] p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    className="sr-only"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#F5F7FA] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        placeholder="Alex Morgan"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full min-w-0 rounded-xl border border-[#263248] bg-[#0B0E14] px-3.5 py-3 text-sm text-[#F5F7FA] placeholder:text-[#7C879C] focus:border-[#245BDB] focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40"
                      />
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#F5F7FA] mb-1.5"
                      >
                        Business Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full min-w-0 rounded-xl border border-[#263248] bg-[#0B0E14] px-3.5 py-3 text-sm text-[#F5F7FA] placeholder:text-[#7C879C] focus:border-[#245BDB] focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-medium text-[#F5F7FA] mb-1.5"
                      >
                        Company or Project Name
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        name="company"
                        placeholder="Acme Health / Stealth SaaS"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full min-w-0 rounded-xl border border-[#263248] bg-[#0B0E14] px-3.5 py-3 text-sm text-[#F5F7FA] placeholder:text-[#7C879C] focus:border-[#245BDB] focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40"
                      />
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="contact-industry"
                        className="block text-xs font-medium text-[#F5F7FA] mb-1.5"
                      >
                        Industry
                      </label>
                      <select
                        id="contact-industry"
                        name="industry"
                        value={selectedIndustry}
                        onChange={handleChange}
                        className="w-full min-w-0 max-w-full rounded-xl border border-[#263248] bg-[#0B0E14] px-3.5 py-3 text-sm text-[#F5F7FA] focus:border-[#245BDB] focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40"
                      >
                        {industriesData.map((ind) => (
                          <option key={ind.id} value={ind.name}>
                            {ind.name}
                          </option>
                        ))}
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="min-w-0">
                      <label
                        htmlFor="contact-product-type"
                        className="block text-xs font-medium text-[#F5F7FA] mb-1.5"
                      >
                        Product Type
                      </label>
                      <select
                        id="contact-product-type"
                        name="productType"
                        value={formData.productType}
                        onChange={handleChange}
                        className="w-full min-w-0 max-w-full rounded-xl border border-[#263248] bg-[#0B0E14] px-3 py-3 text-sm text-[#F5F7FA] focus:border-[#245BDB] focus:outline-none"
                      >
                        {PRODUCT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="contact-budget"
                        className="block text-xs font-medium text-[#F5F7FA] mb-1.5"
                      >
                        Estimated Budget
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full min-w-0 max-w-full rounded-xl border border-[#263248] bg-[#0B0E14] px-3 py-3 text-sm text-[#F5F7FA] focus:border-[#245BDB] focus:outline-none"
                      >
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="contact-timeline"
                        className="block text-xs font-medium text-[#F5F7FA] mb-1.5"
                      >
                        Expected Timeline
                      </label>
                      <select
                        id="contact-timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="w-full min-w-0 max-w-full rounded-xl border border-[#263248] bg-[#0B0E14] px-3 py-3 text-sm text-[#F5F7FA] focus:border-[#245BDB] focus:outline-none"
                      >
                        {TIMELINES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#F5F7FA] mb-1.5"
                    >
                      Project Description &amp; Goals *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Briefly describe your product idea, key users, and what you need built or improved..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#263248] bg-[#0B0E14] px-3.5 py-3 text-sm text-[#F5F7FA] placeholder:text-[#7C879C] focus:border-[#245BDB] focus:outline-none focus:ring-2 focus:ring-[#245BDB]/40 resize-y"
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                    <p className="text-xs text-[#A4ADBD]">
                      Protected inquiry · Details remain strictly confidential.
                    </p>
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A4BF1] px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] hover:bg-[#245BDB] disabled:opacity-60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA7FF]"
                    >
                      {status === 'loading' ? (
                        'Sending Inquiry...'
                      ) : (
                        <>
                          Let&apos;s Build Your Product
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>

                  {status === 'success' && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-4 text-sm text-emerald-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <p>{feedbackMsg}</p>
                    </div>
                  )}

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-950/40 p-4 text-sm text-red-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      <p>{feedbackMsg}</p>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
