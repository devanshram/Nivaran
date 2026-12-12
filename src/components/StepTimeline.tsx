'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface FlowStep {
  id: number;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  timeline: string;
  isDecisionNode?: boolean;
  branches?: {
    label: string;
    action: string;
    cost: string;
    badgeColor: string;
  }[];
}

const stepsData: FlowStep[] = [
  {
    id: 1,
    phase: 'Step 01 • Intake',
    title: 'Reach Out & Share Grievance',
    subtitle: 'Takes only 2 minutes to initiate',
    description: 'Fill our simple form, connect via WhatsApp, or call our advisors. Share what happened with your claim and the reason given by the insurer.',
    deliverables: ['Grievance intake logged', 'Dedicated case advisor assigned', 'Case checklist shared'],
    timeline: 'Within 2–4 Hours',
  },
  {
    id: 2,
    phase: 'Step 02 • Document Collection',
    title: 'Share Your Documents',
    subtitle: 'Secure and confidential audit',
    description: 'Submit your policy schedule, rejection/short-settlement letter, hospital discharge summaries, or relevant bills. We let you know if any record is missing.',
    deliverables: ['Policy terms verification', 'Rejection reason scrutiny', 'Medical/technical audit'],
    timeline: 'Same Day',
  },
  {
    id: 3,
    phase: 'Step 03 • Viability Audit (Decision Node)',
    title: 'Expert Grounds Review & Acceptance',
    subtitle: 'Transparent decision gate — no false promises',
    description: 'Our insurance claim specialists evaluate whether the rejection violates IRDAI master guidelines, policy wordings, or ombudsman precedents.',
    isDecisionNode: true,
    branches: [
      {
        label: 'Valid Legal Grounds Confirmed',
        action: 'Official acceptance & representation initiated. Registration ₹2,499 (all costs incl. GST).',
        cost: '₹2,499 (Incl. GST)',
        badgeColor: 'bg-[#EEF0E3] text-[#4F5733] border-[#CAD2A9]',
      },
      {
        label: 'No Valid Legal Grounds',
        action: 'We tell you honestly why the rejection is lawful. Zero false promises, zero charges.',
        cost: '₹0 • Totally Free',
        badgeColor: 'bg-gray-100 text-gray-700 border-gray-200',
      },
    ],
    deliverables: ['Legal viability report', 'Precedent mapping', 'Written recommendation'],
    timeline: '24–48 Hours',
  },
  {
    id: 4,
    phase: 'Step 04 • Representation',
    title: 'Strategic Multi-Tier Escalation',
    subtitle: 'Pan-India formal institutional advocacy',
    description: 'We draft legal notices and represent your grievance step-by-step before the Insurer Grievance Redressal Cell, IRDAI Bima Bharosa, and the Insurance Ombudsman.',
    deliverables: ['Grievance notice drafted', 'IRDAI portal escalation', 'Ombudsman petition preparation'],
    timeline: 'Continuous until resolution',
  },
  {
    id: 5,
    phase: 'Step 05 • Resolution',
    title: 'Rightful Settlement & Payout',
    subtitle: 'Direct credit to your bank account',
    description: 'The insurance company settles the claim amount according to the agreed policy terms or Ombudsman award directly to your bank account.',
    deliverables: ['Settlement voucher verification', 'Direct bank payout', 'Closure confirmation'],
    timeline: 'Resolution achieved',
  },
];

export default function StepTimeline() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'flowchart' | 'walkthrough'>('flowchart');

  const selectedStep = stepsData.find((s) => s.id === activeStep) || stepsData[0];

  return (
    <section id="how-it-works" className="py-20 lg:py-24 bg-white border-b border-[#EEF0E3] relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#FAFBF7] to-transparent pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#7A8450] animate-pulse"></span>
            End-To-End Resolution Journey
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#1B2430] mb-4">
            How Your Claim Gets Resolved
          </h2>
          <p className="text-lg md:text-xl text-[#5B6675] max-w-3xl mx-auto leading-relaxed">
            A transparent 5-stage institutional flowchart designed to turn rejected or delayed claims into rightful settlements.
          </p>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center p-1.5 mt-8 bg-[#FAFBF7] rounded-2xl border border-[#CAD2A9] shadow-2xs">
            <button
              onClick={() => setViewMode('flowchart')}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                viewMode === 'flowchart'
                  ? 'bg-[#1F4E8C] text-white shadow-xs'
                  : 'text-[#5B6675] hover:text-[#1B2430]'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              Interactive Flowchart
            </button>
            <button
              onClick={() => setViewMode('walkthrough')}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                viewMode === 'walkthrough'
                  ? 'bg-[#1F4E8C] text-white shadow-xs'
                  : 'text-[#5B6675] hover:text-[#1B2430]'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Step-by-Step Details
            </button>
          </div>
        </div>

        {/* FLOWCHART VIEW */}
        {viewMode === 'flowchart' && (
          <div className="space-y-12">
            
            {/* Visual Horizontal Flowchart Bar (Desktop & Tablet) */}
            <div className="bg-[#FAFBF7] border-2 border-[#CAD2A9] rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#CAD2A9]/50">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-[#7A8450] animate-ping" />
                  <span className="text-xs sm:text-sm font-bold text-[#14375F] uppercase tracking-wider">
                    Interactive Claim Resolution Flowchart • Click any step to inspect
                  </span>
                </div>
                <span className="text-xs font-semibold px-3 py-1 bg-[#EEF0E3] text-[#4F5733] rounded-full border border-[#CAD2A9]">
                  Step {activeStep} of 5 Active
                </span>
              </div>

              {/* Node sequence grid */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
                {stepsData.map((step, idx) => {
                  const isActive = activeStep === step.id;
                  return (
                    <div key={step.id} className="relative flex flex-col items-center">
                      {/* Flow Connector Arrow for desktop */}
                      {idx < stepsData.length - 1 && (
                        <div className="hidden md:block absolute top-7 -right-3 w-6 z-20 pointer-events-none text-[#7A8450]">
                          <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      )}

                      {/* Clickable Node Button */}
                      <button
                        onClick={() => setActiveStep(step.id)}
                        className={`w-full text-left p-4 rounded-2xl transition-all duration-300 relative border ${
                          isActive
                            ? 'bg-white border-[#1F4E8C] shadow-lg ring-2 ring-[#1F4E8C]/20 -translate-y-1'
                            : 'bg-white/80 border-[#CAD2A9]/70 hover:border-[#7A8450] hover:bg-white hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                              isActive
                                ? 'bg-[#1F4E8C] text-white shadow-xs'
                                : 'bg-[#EEF0E3] text-[#4F5733]'
                            }`}
                          >
                            0{step.id}
                          </span>
                          {step.isDecisionNode ? (
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                              Gate
                            </span>
                          ) : (
                            <span className="text-[10px] text-[#5B6675]">
                              {step.timeline}
                            </span>
                          )}
                        </div>

                        <p className="text-xs font-bold text-[#7A8450] uppercase tracking-wider">
                          Phase {step.id}
                        </p>
                        <h4 className="text-sm font-serif font-bold text-[#1B2430] leading-snug mt-0.5 line-clamp-2">
                          {step.title}
                        </h4>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Deep Dive Card for Selected Flowchart Node */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Detailed Node Information (7 cols) */}
              <div className="lg:col-span-7 bg-[#FAFBF7] rounded-3xl p-8 border-2 border-[#CAD2A9] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="px-3.5 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-bold uppercase tracking-wider">
                      {selectedStep.phase}
                    </span>
                    <span className="text-xs font-semibold text-[#1F4E8C] bg-[#E8F0FA] px-3 py-1 rounded-full border border-blue-200">
                      Typical Turnaround: {selectedStep.timeline}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#14375F] mb-2">
                    {selectedStep.title}
                  </h3>
                  <p className="text-sm font-medium text-[#7A8450] mb-5">
                    {selectedStep.subtitle}
                  </p>
                  <p className="text-base sm:text-lg text-[#5B6675] leading-relaxed mb-6">
                    {selectedStep.description}
                  </p>

                  {/* If Decision Node, render decision tree branch visual */}
                  {selectedStep.isDecisionNode && selectedStep.branches && (
                    <div className="bg-white rounded-2xl p-5 border border-[#CAD2A9] mb-6 shadow-2xs">
                      <p className="text-xs font-bold uppercase text-[#14375F] tracking-wider mb-3 flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-[#7A8450]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                        </svg>
                        Decision Branching Logic
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedStep.branches.map((branch, i) => (
                          <div key={i} className="p-3.5 rounded-xl border border-gray-200 bg-[#FAFBF7]">
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-xs font-bold text-[#1B2430]">{branch.label}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${branch.badgeColor}`}>
                                {branch.cost}
                              </span>
                            </div>
                            <p className="text-xs text-[#5B6675] leading-relaxed">
                              {branch.action}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Deliverables / Action Items */}
                  <div>
                    <h5 className="text-xs font-bold uppercase text-[#14375F] tracking-wider mb-3">
                      What Happens in this Stage:
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {selectedStep.deliverables.map((item, i) => (
                        <div key={i} className="bg-white p-3 rounded-xl border border-[#EEF0E3] flex items-center gap-2 shadow-2xs">
                          <svg className="w-4 h-4 text-[#7A8450] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-xs font-medium text-[#1B2430]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Navigation through steps */}
                <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#CAD2A9]/50">
                  <button
                    disabled={activeStep === 1}
                    onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
                    className="text-xs sm:text-sm font-semibold text-[#5B6675] hover:text-[#1B2430] disabled:opacity-40 disabled:hover:text-[#5B6675] flex items-center gap-1.5"
                  >
                    ← Previous Phase
                  </button>
                  <div className="flex gap-1.5">
                    {stepsData.map((s) => (
                      <span
                        key={s.id}
                        onClick={() => setActiveStep(s.id)}
                        className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${
                          activeStep === s.id ? 'w-6 bg-[#1F4E8C]' : 'bg-[#CAD2A9]'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    disabled={activeStep === stepsData.length}
                    onClick={() => setActiveStep((prev) => Math.min(stepsData.length, prev + 1))}
                    className="text-xs sm:text-sm font-semibold text-[#1F4E8C] hover:text-[#14375F] disabled:opacity-40 flex items-center gap-1.5"
                  >
                    Next Phase →
                  </button>
                </div>
              </div>

              {/* Accompanying Photo Card (5 cols) */}
              <div className="lg:col-span-5 relative flex flex-col">
                <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white h-full flex flex-col justify-between">
                  <div className="relative h-64 sm:h-72 w-full">
                    <Image
                      src="/images/claim_settlement_relief.jpg"
                      alt="Relieved Indian family holding approved claim settlement"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14375F]/90 via-[#14375F]/20 to-transparent" />
                    
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-[#CAD2A9] flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#7A8450] animate-pulse" />
                      <span className="text-xs font-bold text-[#14375F]">The Final Outcome</span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#EEF0E3]">Financial Peace Restored</p>
                      <h4 className="text-lg font-serif font-bold text-white leading-snug">
                        From Frustrating Rejection to Fair Settlement
                      </h4>
                    </div>
                  </div>

                  <div className="p-6 bg-[#FAFBF7] flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1B2430]">
                        <span className="w-5 h-5 rounded-full bg-[#EEF0E3] text-[#7A8450] flex items-center justify-center font-bold">✓</span>
                        <span>Zero upfront charge before grounds assessment</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1B2430]">
                        <span className="w-5 h-5 rounded-full bg-[#EEF0E3] text-[#7A8450] flex items-center justify-center font-bold">✓</span>
                        <span>Registration fee ₹2,499 only charged after acceptance</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1B2430]">
                        <span className="w-5 h-5 rounded-full bg-[#EEF0E3] text-[#7A8450] flex items-center justify-center font-bold">✓</span>
                        <span>Direct settlement payout into your bank account</span>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-[#CAD2A9]/50">
                      <a
                        href="/#contact"
                        className="w-full inline-flex items-center justify-center bg-[#1F4E8C] text-white rounded-xl py-3 px-4 font-semibold text-sm hover:bg-[#14375F] transition-colors shadow-sm"
                      >
                        Start Your Case Review Now
                        <svg className="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* WALKTHROUGH VIEW */}
        {viewMode === 'walkthrough' && (
          <div className="max-w-4xl mx-auto space-y-6">
            {stepsData.map((step, index) => (
              <div
                key={step.id}
                className="bg-[#FAFBF7] rounded-3xl p-6 sm:p-8 border border-[#CAD2A9] shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-[#CAD2A9]/50">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#1F4E8C] text-white flex items-center justify-center font-bold text-sm shadow-xs">
                      0{step.id}
                    </span>
                    <div>
                      <span className="text-xs font-bold text-[#7A8450] uppercase tracking-wider">
                        {step.phase}
                      </span>
                      <h3 className="text-xl font-serif font-bold text-[#1B2430]">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 bg-white text-[#14375F] rounded-full border border-[#CAD2A9] self-start sm:self-auto">
                    {step.timeline}
                  </span>
                </div>
                <p className="text-[#5B6675] text-base leading-relaxed mb-4">
                  {step.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {step.deliverables.map((deliv, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-xs font-medium text-[#4F5733] border border-[#CAD2A9]/70"
                    >
                      <svg className="w-3.5 h-3.5 text-[#7A8450]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {deliv}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
