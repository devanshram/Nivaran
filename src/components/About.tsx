'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-24 bg-white border-b border-[#EEF0E3] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-4">
            About Nivaran • Established 2019
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#1B2430] leading-tight max-w-3xl mx-auto">
            Navigating health insurance claims shouldn&apos;t feel overwhelming.
          </h2>
          <div className="mt-4 h-1 w-20 bg-[#7A8450] mx-auto rounded-full" aria-hidden="true" />
        </div>

        {/* Story Two-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Column: Premium Founder Portrait */}
          <div className="md:col-span-5 relative group">
            {/* Ambient subtle glow matching the photo's dark navy tone */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1F4E8C]/20 to-[#7A8450]/15 rounded-3xl filter blur-xl transform scale-98 -z-10" />

            {/* Framed Executive Portrait */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#CAD2A9]/60 bg-[#0F2238]">
              <div className="relative aspect-[3/4] sm:aspect-[4/5] md:aspect-[3/4] lg:h-[500px] w-full overflow-hidden">
                <Image
                  src="/images/founder_parag.jpg"
                  alt="Parag Rajesh Chandan, Founder & Principal Consultant of Nivaran"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 420px"
                  className="object-cover object-[center_12%] group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  priority
                />
                
                {/* Seamless vignette matching the navy photo background */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A2C] via-[#0B1A2C]/30 to-transparent pointer-events-none" />

                {/* Refined Integrated Founder Card */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-[#EEF0E3] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-1.5 border border-white/20 shadow-xs">
                    Founder &amp; Principal Consultant
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white leading-tight">
                    Parag Rajesh Chandan
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-1 leading-snug font-light">
                    Guiding policyholders &amp; families through claims across India.
                  </p>
                </div>
              </div>
            </div>

            {/* Unified divided stats bar */}
            <div className="grid grid-cols-3 divide-x divide-[#CAD2A9]/60 bg-[#FAFBF7] border border-[#CAD2A9]/70 rounded-2xl py-3 px-2 text-center mt-4 shadow-2xs">
              <div className="px-1">
                <p className="text-base sm:text-lg font-bold font-serif text-[#1F4E8C]">5+ Yrs</p>
                <p className="text-[10px] sm:text-[11px] text-[#5B6675] font-medium">Claim Expertise</p>
              </div>
              <div className="px-1">
                <p className="text-base sm:text-lg font-bold font-serif text-[#7A8450]">₹2,499</p>
                <p className="text-[10px] sm:text-[11px] text-[#5B6675] font-medium">Inclusive of GST</p>
              </div>
              <div className="px-1">
                <p className="text-base sm:text-lg font-bold font-serif text-[#14375F]">Pan-India</p>
                <p className="text-[10px] sm:text-[11px] text-[#5B6675] font-medium">Assistance</p>
              </div>
            </div>
          </div>

          {/* Right Column: Mission Text */}
          <div className="md:col-span-7 space-y-4 sm:space-y-5 text-[#5B6675] text-sm sm:text-base lg:text-lg leading-relaxed">
            <p>
              <strong className="text-[#1B2430] font-semibold">Nivaran was founded in 2019</strong> by Parag Rajesh Chandan with a single focus: helping policyholders navigate complex health insurance claims with clarity and confidence.
            </p>
            <p>
              When a medical emergency occurs, dealing with pre-authorisation delays, voluminous documentation checklists, multiple query rounds, and deduction letters creates immense stress for families who should be focusing on recovery.
            </p>
            <p>
              We provide end-to-end assistance — reviewing policy conditions, compiling discharge and hospital bills, communicating with TPAs and insurers, and answering queries efficiently.
            </p>
            
            <div className="bg-gradient-to-r from-[#F4F6EE] to-[#FAFBF7] border-l-4 border-[#7A8450] p-5 sm:p-6 rounded-r-2xl shadow-2xs mt-4">
              <p className="text-base sm:text-lg font-semibold text-[#14375F] leading-snug">
                &ldquo;Our belief is simple: every claimant deserves clear answers, respectful guidance, and a transparent claims process.&rdquo;
              </p>
              <p className="text-xs font-semibold text-[#7A8450] uppercase tracking-wider mt-2">
                — Parag Rajesh Chandan, Founder
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/founders/"
                className="inline-flex items-center text-sm font-semibold text-[#1F4E8C] hover:text-[#14375F] underline underline-offset-4"
              >
                Read our full founder story &rarr;
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
