'use client';

import { createContext, useContext, useState, useCallback } from 'react';

interface InquiryContextValue {
  selectedIndustry: string;
  setSelectedIndustry: (industryName: string) => void;
  activeCaseStudyId: string | null;
  setActiveCaseStudyId: (id: string | null) => void;
  prefillInquiryAndScroll: (industryName: string) => void;
  openCaseStudyAndScroll: (caseStudyId: string) => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [selectedIndustry, setSelectedIndustry] = useState('Barbershop & Beauty');
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string | null>(null);

  const prefillInquiryAndScroll = useCallback((industryName: string) => {
    setSelectedIndustry(industryName);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openCaseStudyAndScroll = useCallback((caseStudyId: string) => {
    setActiveCaseStudyId(caseStudyId);
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <InquiryContext.Provider
      value={{
        selectedIndustry,
        setSelectedIndustry,
        activeCaseStudyId,
        setActiveCaseStudyId,
        prefillInquiryAndScroll,
        openCaseStudyAndScroll,
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error('useInquiry must be used within InquiryProvider');
  }
  return ctx;
}
