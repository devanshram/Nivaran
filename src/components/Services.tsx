'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const services = [
  {
    title: 'Cashless Claim Assistance',
    description:
      'Support through hospital pre-authorisation paperwork, query resolution, and direct coordination with TPAs to prevent out-of-pocket delays.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: 'Reimbursement Claim Support',
    description:
      'Organising discharge summaries, itemised hospital bills, pharmacy receipts, and physician reports for a complete, clean submission.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21l-7-7-7 7V5a2 2 0 012-2h10a2 2 0 012 2v16z" />
      </svg>
    ),
  },
  {
    title: 'Documentation Support',
    description:
      'Reviewing medical records, prescription timelines, and diagnostic proofs to ensure insurer checklists are properly fulfilled.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: 'Insurer Query Assistance',
    description:
      'Translating medical queries raised by insurance underwriters and helping you draft accurate, complete responses within deadlines.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    title: 'Claim Follow-Up',
    description:
      'Tracking progress with TPAs and insurers at regular intervals so you receive clear status updates without having to chase them yourself.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Claim Deduction Review',
    description:
      'Examining settlement sheets to understand reasons for disallowed charges, non-medical deductions, and room rent proportional cuts.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white border-b border-[#EEF0E3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-4">
            How Nivaran Helps
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#1B2430]">
            Our Claim Assistance Services
          </h2>
          <p className="mt-3 text-[#5B6675] text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Practical, end-to-end support for policyholders navigating health insurance claims.
          </p>
        </div>

        {/* Feature Grid with High Quality Image Banner */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-8 sm:mb-12">
          <div className="md:col-span-5 lg:col-span-4 rounded-3xl overflow-hidden border border-[#EEF0E3] shadow-sm relative group bg-[#FAFBF7]">
            <Image
              src="/images/insurance_advocacy.jpg"
              alt="Health insurance claim documentation and consultation"
              width={500}
              height={600}
              className="w-full h-[260px] sm:h-[320px] md:h-full md:min-h-[360px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14375F]/95 via-[#14375F]/35 to-transparent flex flex-col justify-end p-5 sm:p-6 text-white">
              <span className="text-xs uppercase font-bold text-[#EEF0E3] tracking-wider mb-1">Clear Communication</span>
              <h3 className="font-serif text-lg sm:text-xl font-bold mb-1.5 sm:mb-2">We manage the complexity for you</h3>
              <p className="text-xs text-white/85 leading-relaxed">
                From documentation checks to insurer follow-ups, we help ensure your case is represented clearly.
              </p>
            </div>
          </div>

          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {services.slice(0, 4).map((service, index) => (
              <div
                key={index}
                className="bg-[#FAFBF7] rounded-2xl p-6 border border-[#EEF0E3] hover:border-[#CAD2A9] hover:bg-white transition-all duration-300 shadow-2xs hover:shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#EEF0E3] text-[#4F5733] flex items-center justify-center mb-4">
                    {service.icon}
                  </div>
                  <h4 className="font-serif font-bold text-lg text-[#1B2430] mb-2">
                    {service.title}
                  </h4>
                  <p className="text-[#5B6675] text-xs sm:text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Remaining 2 services in clean row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
          {services.slice(4).map((service, index) => (
            <div
              key={index}
              className="bg-[#FAFBF7] rounded-2xl p-6 border border-[#EEF0E3] hover:border-[#CAD2A9] hover:bg-white transition-all duration-300 shadow-2xs hover:shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EEF0E3] text-[#4F5733] flex items-center justify-center mb-4">
                {service.icon}
              </div>
              <h4 className="font-serif font-bold text-lg text-[#1B2430] mb-2">
                {service.title}
              </h4>
              <p className="text-[#5B6675] text-xs sm:text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-[#1F4E8C] text-white hover:bg-[#14375F] px-8 py-3.5 rounded-2xl text-sm font-semibold transition-all shadow-sm"
          >
            <span>Discuss Your Claim</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
}
