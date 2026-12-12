'use client';

import React, { useEffect, useRef, useState } from 'react';

const IconWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="w-12 h-12 rounded-full bg-[#EEF0E3] border border-[#CAD2A9] flex items-center justify-center text-[#4F5733] shadow-2xs mb-4">
    {children}
  </div>
);

const featureItems = [
  {
    title: 'Cashless & Reimbursement Support',
    subtitle: 'From hospital pre-authorisation to post-discharge claim filing',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    )
  },
  {
    title: 'Transparent Pricing',
    subtitle: '₹2,499 one-time registration, all costs inclusive of GST',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    title: 'Document & Query Assistance',
    subtitle: 'Clear responses to insurer deficiencies without confusion',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  },
  {
    title: 'Regular Status Updates',
    subtitle: 'Transparent updates via WhatsApp and phone throughout your claim',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    )
  }
];

export default function TrustStrip() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="bg-gradient-to-b from-[#F4F6EE] to-[#FAFBF7] py-16 px-6 lg:px-12 border-b border-[#CAD2A9]/50"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureItems.map((item, index) => (
            <div 
              key={index}
              className={`flex flex-col items-center text-center transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 motion-reduce:translate-y-0 motion-reduce:opacity-100'
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <IconWrapper>{item.icon}</IconWrapper>
              <h3 className="font-semibold text-[#1B2430] text-base mb-1">{item.title}</h3>
              <p className="text-xs text-[#5B6675] leading-relaxed max-w-xs">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
