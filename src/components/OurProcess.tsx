'use client';

import React, { useState } from 'react';

interface ProcessStep {
  id: number;
  title: string;
  summary: string;
  detail: string;
  icon: React.ReactNode;
}

const steps: ProcessStep[] = [
  {
    id: 1,
    title: 'Connect With Us',
    summary: 'Share your claim situation in a brief conversation.',
    detail:
      'Reach out via phone, WhatsApp, or the contact form. Tell us about your insurance claim — whether it is a cashless hospitalisation, a reimbursement claim, a query raised by the insurer, or a deduction you received. We listen first and ask only what is relevant.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Understand the Claim',
    summary: 'We review the details and identify the right assistance.',
    detail:
      'We review the information you share — the insurer, claim type, policy details, and what has happened so far. We ask follow-up questions to understand what assistance is most appropriate. This helps us identify whether you need help with documentation, a query response, a follow-up, or coordination with the insurer or TPA.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Collect Documents',
    summary: 'Organise the documents required for your claim.',
    detail:
      'We guide you through the documents needed for your specific claim. This typically includes the policy document, hospitalisation records, discharge summary, bills, doctor\'s certificates, and any insurer communication. The exact requirements depend on the insurer, claim type, and the stage of your claim. We help you organise and verify what you have.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Claim Coordination',
    summary: 'We assist with the claim process from your side.',
    detail:
      'For cashless claims, we help with coordination between the hospital insurance desk and the TPA or insurer. For reimbursement claims, we assist with organising the claim submission correctly. We make sure the required information is presented clearly and that your documents are submitted in the right format to avoid unnecessary delays.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Query & Follow-Up',
    summary: 'We help you respond to insurer queries clearly.',
    detail:
      'If the insurer or TPA raises a query or requests additional documentation, we help you understand exactly what is being asked and assist you in preparing a clear, complete response. We also follow up with the insurer at appropriate intervals and keep you informed of progress, so you do not have to manage the back-and-forth on your own.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    id: 6,
    title: 'Updates & Assistance',
    summary: 'You receive regular updates throughout the process.',
    detail:
      'We keep you informed at each stage of the claim process. The insurer\'s decision on your claim — including approval, settlement amount, or any further requirements — is made by the insurer according to your policy terms and their procedures. Our role is to ensure that your side of the process is managed as clearly and completely as possible.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  },
];

export default function OurProcess() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const active = steps.find((s) => s.id === activeStep) || steps[0];

  const handleKeyDown = (e: React.KeyboardEvent, id: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveStep(id);
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveStep((prev) => Math.min(steps.length, prev + 1));
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveStep((prev) => Math.max(1, prev - 1));
    }
  };

  return (
    <section
      id="our-process"
      className="py-24 bg-white border-b border-[#EEF0E3]"
      aria-label="Our process"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-4">
            How We Help
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#1B2430] mb-3 sm:mb-4">
            Our Process
          </h2>
          <p className="text-[#5B6675] text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            From understanding your claim to coordinating documentation and follow-ups, we guide you through each step.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-start">
          {/* Step selector — left column on desktop & tablet, top on mobile */}
          <div className="md:col-span-5" role="tablist" aria-label="Process steps">
            <div className="space-y-2">
              {steps.map((step) => {
                const isActive = activeStep === step.id;
                return (
                  <div
                    key={step.id}
                    role="tab"
                    tabIndex={0}
                    aria-selected={isActive}
                    aria-controls={`process-detail-${step.id}`}
                    onClick={() => setActiveStep(step.id)}
                    onKeyDown={(e) => handleKeyDown(e, step.id)}
                    className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl cursor-pointer transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#1F4E8C] focus:ring-offset-1 active:scale-[0.99] ${
                      isActive
                        ? 'bg-[#1F4E8C] text-white shadow-sm'
                        : 'bg-[#FAFBF7] text-[#5B6675] hover:bg-[#EEF0E3] hover:text-[#1B2430]'
                    }`}
                  >
                    {/* Step number */}
                    <span
                      className={`w-7 sm:w-8 h-7 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        isActive ? 'bg-white/20 text-white' : 'bg-white text-[#1F4E8C] border border-[#CAD2A9]'
                      }`}
                      aria-hidden="true"
                    >
                      {step.id}
                    </span>

                    {/* Icon */}
                    <span
                      className={`flex-shrink-0 ${isActive ? 'text-white' : 'text-[#7A8450]'}`}
                      aria-hidden="true"
                    >
                      {step.icon}
                    </span>

                    {/* Title */}
                    <div className="flex-1 min-w-0">
                      <p className={`font-semibold text-xs sm:text-sm leading-snug ${isActive ? 'text-white' : 'text-[#1B2430]'}`}>
                        {step.title}
                      </p>
                      <p className={`text-[11px] sm:text-xs mt-0.5 leading-snug line-clamp-1 sm:line-clamp-none ${isActive ? 'text-white/75' : 'text-[#5B6675]'}`}>
                        {step.summary}
                      </p>
                    </div>

                    {/* Active indicator */}
                    {isActive && (
                      <svg className="w-4 h-4 text-white flex-shrink-0 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detail panel — right column on desktop & tablet */}
          <div className="md:col-span-7">
            <div
              id={`process-detail-${active.id}`}
              role="tabpanel"
              aria-label={`Step ${active.id}: ${active.title}`}
              className="bg-[#FAFBF7] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-[#EEF0E3] min-h-[260px] sm:min-h-[300px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs font-bold text-[#7A8450] uppercase tracking-wider">
                    Step {active.id} of {steps.length}
                  </span>
                  <div className="h-px flex-1 bg-[#EEF0E3]" aria-hidden="true" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1B2430] mb-5">
                  {active.title}
                </h3>

                <p className="text-[#5B6675] text-base sm:text-lg leading-relaxed">
                  {active.detail}
                </p>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#EEF0E3]">
                <button
                  onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
                  disabled={activeStep === 1}
                  className="flex items-center gap-2 text-sm font-medium text-[#5B6675] hover:text-[#1B2430] disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-[#1F4E8C] rounded"
                  aria-label="Previous step"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>

                {/* Progress dots */}
                <div className="flex gap-1.5" aria-hidden="true">
                  {steps.map((s) => (
                    <span
                      key={s.id}
                      className={`rounded-full transition-all duration-300 ${
                        s.id === activeStep ? 'w-5 h-2 bg-[#1F4E8C]' : 'w-2 h-2 bg-[#CAD2A9]'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setActiveStep((prev) => Math.min(steps.length, prev + 1))}
                  disabled={activeStep === steps.length}
                  className="flex items-center gap-2 text-sm font-medium text-[#1F4E8C] hover:text-[#14375F] disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-[#1F4E8C] rounded"
                  aria-label="Next step"
                >
                  Next
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
