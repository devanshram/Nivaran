import React from 'react';
import Link from 'next/link';

const CTABand = () => {
  return (
    <section className="bg-gradient-to-br from-[#1F4E8C] to-[#14375F] text-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-y-4 border-[#7A8450]">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        
        {/* Signature Brand Statement */}
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/10 backdrop-blur-md text-[#EEF0E3] border border-white/20 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-5 sm:mb-6">
          Your claim, our support.
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold mb-4 sm:mb-6 leading-tight">
          Dealing with a health insurance claim shouldn&apos;t feel overwhelming.
        </h2>

        <p className="text-base sm:text-lg md:text-xl text-[#EEF0E3]/90 mb-6 sm:mb-8 max-w-2xl leading-relaxed">
          Whether you need assistance with cashless pre-authorisation, post-discharge reimbursement, documentation, or replying to insurer queries, our team is here to guide you step-by-step.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center w-full max-w-md">
          <Link
            href="/#contact"
            className="w-full sm:w-auto bg-white text-[#1F4E8C] font-semibold text-sm sm:text-base py-3.5 sm:py-4 px-6 sm:px-8 rounded-2xl hover:bg-[#F7F9FB] transition-all duration-300 shadow-md text-center"
          >
            Get Started
          </Link>
          <a
            href="https://wa.me/919422545006"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto border-2 border-[#CAD2A9] text-[#EEF0E3] bg-[#7A8450]/40 hover:bg-[#7A8450]/60 font-semibold text-sm sm:text-base py-3.5 sm:py-4 px-6 sm:px-8 rounded-2xl transition-all duration-300 text-center"
          >
            Talk to Nivaran
          </a>
        </div>

        <p className="text-xs text-[#EEF0E3]/70 mt-6">
          Registration Fee: ₹2,499 (all costs inclusive of GST) • Dedicated health insurance claim guidance across India
        </p>
      </div>
    </section>
  );
};

export default CTABand;
