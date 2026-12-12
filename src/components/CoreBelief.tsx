'use client';

import React from 'react';

export default function CoreBelief() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-r from-[#F4F6EE] via-[#FAFBF7] to-[#EEF0E3] border-b border-[#CAD2A9]/60 relative overflow-hidden">
      {/* Decorative ambient blurred orbs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#E8F0FA]/60 rounded-full filter blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#EEF0E3]/60 rounded-full filter blur-3xl pointer-events-none -z-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-[#CAD2A9] relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Core Message (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#7A8450] animate-pulse" />
                Our Core Belief
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#14375F] leading-snug">
                Your hard-earned money matters. Your concerns matter.
              </h3>

              <p className="text-[#5B6675] text-base sm:text-lg leading-relaxed">
                Insurance is purchased with the hope of protecting what families have worked hard to build. When a claim does not go as expected, the uncertainty can feel overwhelming.
              </p>

              <p className="text-[#5B6675] text-base leading-relaxed">
                Nivaran was established to guide, inform, and support individuals through an otherwise opaque process. Because no one should feel taken for granted simply because they don&apos;t know how to navigate the insurance system.
              </p>

              <div className="bg-[#FAFBF7] rounded-2xl p-5 border-l-4 border-[#7A8450] shadow-2xs">
                <p className="text-sm font-semibold text-[#1B2430] italic mb-1">
                  &ldquo;Every individual deserves to be heard, informed, and treated fairly.&rdquo;
                </p>
                <p className="text-xs font-bold text-[#1F4E8C] uppercase tracking-wider">
                  — Nivaran Founding Conviction
                </p>
              </div>
            </div>

            {/* Right Column: Visual Comparison Infographic Card (5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-b from-[#FAFBF7] to-white p-6 sm:p-7 rounded-2xl border-2 border-[#CAD2A9] shadow-xs">
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#CAD2A9]/50">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#14375F]">
                  The Nivaran Difference
                </h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9]">
                  Policyholder Advocacy
                </span>
              </div>

              <div className="space-y-4">
                {/* Contrast item 1 */}
                <div className="p-3.5 rounded-xl bg-white border border-red-100 shadow-2xs">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-4 h-4 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold shrink-0">✕</span>
                    <span className="text-xs font-bold text-gray-700">Facing Rejection Alone</span>
                  </div>
                  <p className="text-xs text-[#5B6675] pl-6">
                    Generic rejection letters, confusing policy clauses, and circular customer care loops.
                  </p>
                </div>

                {/* Contrast item 2 */}
                <div className="p-3.5 rounded-xl bg-[#F4F6EE] border border-[#CAD2A9] shadow-2xs">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-4 h-4 rounded-full bg-[#7A8450] text-white flex items-center justify-center text-xs font-bold shrink-0">✓</span>
                    <span className="text-xs font-bold text-[#14375F]">With Nivaran Support</span>
                  </div>
                  <p className="text-xs text-[#4F5733] pl-6 font-medium">
                    Legal clause audit, statutory notice drafting, IRDAI Bima Bharosa &amp; Ombudsman representation.
                  </p>
                </div>
              </div>

              {/* Bottom Assurance Strip */}
              <div className="mt-5 pt-4 border-t border-[#CAD2A9]/50 flex items-center justify-between text-xs font-semibold text-[#1F4E8C]">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-[#7A8450]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Fair Hearing Guaranteed
                </span>
                <span className="text-[#7A8450]">Pan-India</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
