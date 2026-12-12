'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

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

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative bg-[#FAFBF7] overflow-hidden py-14 sm:py-20 lg:py-24 border-b border-[#EEF0E3]"
    >
      {/* Soft atmospheric gradient background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-[36rem] h-[36rem] bg-[#EEF0E3] rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute -bottom-24 -left-24 w-[32rem] h-[32rem] bg-[#E8F0FA] rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute top-1/2 left-1/3 w-[26rem] h-[26rem] bg-[#F4F6EE] rounded-full mix-blend-multiply filter blur-2xl opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Subhead, CTAs & Chips (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            <div 
              className={`transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {/* Trust Badge with Muted Olive Tone */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF0E3] border border-[#CAD2A9] text-[#4F5733] text-xs sm:text-sm font-semibold mb-5 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#7A8450] animate-pulse"></span>
                Professional Health Insurance Claim Assistance
              </div>

              {/* Tagline & Main Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#1B2430] font-bold leading-[1.15] tracking-tight">
                Your claim, our support.
              </h1>

              {/* Empathetic Sub-headline */}
              <p className="mt-4 sm:mt-5 text-base sm:text-lg lg:text-xl text-[#5B6675] max-w-2xl leading-relaxed">
                Hospitalisation is stressful enough without having to navigate complicated insurance paperwork. Nivaran assists you through cashless pre-authorisation, reimbursement claims, insurer queries, and claim follow-ups across India.
              </p>
            </div>

            {/* Action Buttons */}
            <div 
              className={`flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1 transition-all duration-700 delay-150 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Link 
                href="/#contact"
                className="inline-flex items-center justify-center w-full sm:w-auto bg-[#1F4E8C] text-white rounded-2xl px-6 sm:px-8 py-3.5 sm:py-4 font-semibold text-sm sm:text-base hover:bg-[#14375F] shadow-md hover:shadow-lg transition-all focus:ring-4 focus:ring-[#E8F0FA]"
              >
                Get Claim Assistance
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link 
                href="/#our-process"
                className="inline-flex items-center justify-center w-full sm:w-auto border-2 border-[#7A8450] text-[#4F5733] bg-[#F4F6EE] hover:bg-[#EEF0E3] rounded-2xl px-6 sm:px-8 py-3.5 sm:py-4 font-semibold text-sm sm:text-base transition-all"
              >
                Understand Our Process
              </Link>
            </div>

            {/* Muted Olive Trust Chips */}
            <div 
              className={`flex flex-wrap gap-2.5 pt-2 transition-all duration-700 delay-250 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {[
                'Cashless Pre-Auth Support',
                'Reimbursement Help',
                'TPA Query Resolution',
                'Registration ₹2,499 (Incl. GST)'
              ].map((chip) => (
                <span 
                  key={chip} 
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9]/80 text-xs sm:text-sm font-medium shadow-2xs"
                >
                  <svg className="w-3.5 h-3.5 text-[#7A8450]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {chip}
                </span>
              ))}
            </div>

          </div>

          {/* Right Column: Photography (5 cols) */}
          <div 
            className={`lg:col-span-5 relative transition-all duration-1000 delay-200 ease-out ${
              isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-98'
            }`}
          >
            {/* Ambient Warm Glow behind the image frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#7A8450]/25 to-[#1F4E8C]/20 rounded-3xl filter blur-2xl transform scale-95 -z-10"></div>

            {/* Main Photography Container */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
              <Image
                src="/images/hero_family.jpg"
                alt="Relieved Indian family with health insurance claim support"
                width={800}
                height={600}
                className="w-full h-auto object-cover transform hover:scale-[1.02] transition-transform duration-700 ease-out"
                priority
              />

              {/* Floating Reassurance Pill: Top Left */}
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white/95 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-lg border border-[#EEF0E3] flex items-center gap-1.5 sm:gap-2">
                <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#7A8450] animate-pulse"></span>
                <span className="text-[11px] sm:text-xs font-bold text-[#14375F] tracking-tight">Health Insurance Support</span>
              </div>

              {/* Floating Reassurance Pill: Bottom Right */}
              <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 bg-[#14375F]/95 backdrop-blur-md text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl shadow-lg border border-white/20 flex items-center gap-2 max-w-[200px] sm:max-w-[240px]">
                <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-full bg-[#7A8450] flex items-center justify-center shrink-0 text-white">
                  <svg className="w-3 sm:w-3.5 h-3 sm:h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] sm:text-[11px] font-bold text-[#EEF0E3]">Clear Documentation</p>
                  <p className="text-[9px] sm:text-[10px] text-white/80">Every Query Handled with Care</p>
                </div>
              </div>
            </div>

            {/* Subtle caption beneath */}
            <div className="mt-3 px-2 flex items-center justify-between text-xs text-[#5B6675]">
              <span className="flex items-center gap-1.5 font-medium text-[#4F5733]">
                <svg className="w-4 h-4 text-[#7A8450]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Empathetic Assistance
              </span>
              <span className="text-gray-400">Pan-India Support</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
