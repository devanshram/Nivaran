'use client';

import React from 'react';
import Link from 'next/link';

export default function FeeCalculator() {
  return (
    <section id="pricing" className="py-20 lg:py-24 bg-[#FAFBF7] border-y border-[#EEF0E3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading from Founder Guidelines */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-3">
            Consultation &amp; Registration
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#1B2430] font-bold mb-4 leading-tight max-w-3xl mx-auto">
            Take the First Step Towards Clarity.
          </h2>
          <p className="text-lg md:text-xl text-[#5B6675] max-w-3xl mx-auto leading-relaxed">
            You don&apos;t have to navigate a complicated insurance claim without guidance. If your claim has been rejected, settled for less than expected, or affected by concerns about your policy, Nivaran can help you understand your situation and explore the options available to you.
          </p>
        </div>

        {/* Two Transparent Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 max-w-5xl mx-auto">
          
          {/* Card 1: Registration Fee */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border-2 border-[#1F4E8C] relative flex flex-col justify-between">
            <div className="absolute -top-3.5 left-8 bg-[#1F4E8C] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-2xs">
              One-Time Registration
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-2 mt-2">
                <h3 className="text-2xl font-serif font-bold text-[#1B2430]">Registration Fee</h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9]">
                  Charged After Acceptance
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl sm:text-5xl font-serif font-bold text-[#1F4E8C]">₹2,499</span>
                <span className="text-sm font-semibold text-[#7A8450]">(All costs are including GST)</span>
              </div>

              <p className="text-[#5B6675] text-sm leading-relaxed mb-6">
                Charged <strong>only after</strong> our insurance claims team reviews your documents, confirms valid grounds, and formally accepts your case.
              </p>

              <div className="space-y-3 pt-4 border-t border-gray-100">
                <div className="flex items-start gap-3 text-sm text-[#1B2430]">
                  <svg className="w-5 h-5 text-[#7A8450] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Comprehensive policy terms &amp; rejection letter audit</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#1B2430]">
                  <svg className="w-5 h-5 text-[#7A8450] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Legal representation before Insurer Grievance Redressal</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#1B2430]">
                  <svg className="w-5 h-5 text-[#7A8450] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Escalation to IRDAI Bima Bharosa &amp; Insurance Ombudsman</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#1B2430]">
                  <svg className="w-5 h-5 text-[#7A8450] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Continuous updates and dedicated case guidance throughout</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <Link
                href="/#contact"
                className="w-full inline-flex items-center justify-center bg-[#1F4E8C] text-white py-4 px-6 rounded-2xl font-semibold hover:bg-[#14375F] transition-all shadow-sm text-base"
              >
                Get Started
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Card 2: Guided Support & Reassurance */}
          <div className="bg-[#F4F6EE] rounded-3xl p-8 sm:p-10 shadow-sm border-2 border-[#CAD2A9] flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="text-2xl font-serif font-bold text-[#4F5733]">Claims Consultancy</h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white text-[#7A8450] border border-[#CAD2A9]">
                  Informed Guidance
                </span>
              </div>

              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#14375F] mb-2">
                You Never Face It Alone
              </div>

              <p className="text-[#5B6675] text-sm leading-relaxed mb-6">
                Behind every claim is a family, years of hard-earned savings, or a crucial health need. We make the insurance process easier to understand so you approach your situation with confidence.
              </p>

              <div className="space-y-3 pt-4 border-t border-[#CAD2A9]/50">
                <div className="flex items-start gap-3 text-sm text-[#1B2430]">
                  <svg className="w-5 h-5 text-[#7A8450] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span><strong>Zero upfront charge</strong> to submit and share your case details</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#1B2430]">
                  <svg className="w-5 h-5 text-[#7A8450] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>All costs are fully inclusive of GST — no surprise taxes</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#1B2430]">
                  <svg className="w-5 h-5 text-[#7A8450] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>No false promises — clear and realistic assessment of your options</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#1B2430]">
                  <svg className="w-5 h-5 text-[#7A8450] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Settlement fee terms clearly detailed in our agreement &amp; FAQs</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <Link
                href="/#contact"
                className="w-full inline-flex items-center justify-center border-2 border-[#7A8450] text-[#4F5733] bg-white hover:bg-[#EEF0E3] py-4 px-6 rounded-2xl font-semibold transition-all text-base"
              >
                Talk to Nivaran
              </Link>
            </div>
          </div>

        </div>

        {/* GST & Fee Transparency Callout */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl p-5 border border-[#CAD2A9] text-center shadow-xs">
          <p className="text-sm text-[#5B6675]">
            <strong className="text-[#1B2430]">Tax &amp; Fee Policy:</strong> All costs quoted by Nivaran are <strong>including GST</strong>. Details regarding the settlement terms and success fee structure are outlined in our agreement and detailed in our <a href="#faq" className="text-[#1F4E8C] underline font-semibold hover:text-[#14375F]">FAQs</a>.
          </p>
        </div>

      </div>
    </section>
  );
}
