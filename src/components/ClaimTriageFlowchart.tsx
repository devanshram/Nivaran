'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface TriageCase {
  id: string;
  category: string;
  badge: string;
  title: string;
  rejectionReason: string;
  regulatoryGround: string;
  statutoryRule: string;
  recoveryPotential: 'High' | 'Very High' | 'Viable after Medical Audit';
  recommendedRoute: string[];
}

const triageCases: TriageCase[] = [
  {
    id: 'health-ped',
    category: 'Health Insurance',
    badge: 'Most Common',
    title: 'Claim Rejected for Alleged "Pre-Existing Condition"',
    rejectionReason: 'Insurer claims you had hypertension, diabetes, or related conditions prior to policy issuance without proving causal link.',
    regulatoryGround: 'Under IRDAI Health Regulations, a condition must have been diagnosed or treated within 48 months prior to inception, and must have a direct medical nexus to the hospitalization.',
    statutoryRule: 'IRDAI Guidelines on Pre-Existing Diseases & Ombudsman Precedents',
    recoveryPotential: 'Very High',
    recommendedRoute: ['Medical History Audit', 'Grievance Legal Notice', 'Insurance Ombudsman Hearing'],
  },
  {
    id: 'health-short-settle',
    category: 'Health Insurance',
    badge: 'Frequent Dispute',
    title: 'Short-Settlement via Arbitrary Deductions',
    rejectionReason: 'Insurer cut 30%–60% of hospital bill under "proportionate room rent sub-limit" or "non-medical expenses".',
    regulatoryGround: 'Insurers often apply proportionate deductions indiscriminately to doctor fees, ICU, and surgery charges where policy wordings do not mandate it.',
    statutoryRule: 'IRDAI Standardization of Health Exclusions & Proportionate Sub-Limits',
    recoveryPotential: 'High',
    recommendedRoute: ['Itemized Billing Audit', 'Insurer Grievance Letter', 'Ombudsman Reconciliation'],
  },
  {
    id: 'health-delay',
    category: 'Health / Motor',
    badge: 'Procedural Rejection',
    title: 'Rejected for "Delayed Intimation" Beyond 24/48 Hours',
    rejectionReason: 'Claim rejected simply because intimation was not sent within 24 hours of emergency admission or accident.',
    regulatoryGround: 'Supreme Court of India (Gurshinder Singh vs Sriram General Insurance) held that genuine claims cannot be rejected merely on delayed intimation if the incident is proven true.',
    statutoryRule: 'Supreme Court Ruling & IRDAI Circular Ref: IRDA/HLTH/MISC/CIR/216/09/2011',
    recoveryPotential: 'Very High',
    recommendedRoute: ['Emergency Proof Collation', 'Supreme Court Precedent Notice', 'Ombudsman Fast-Track'],
  },
  {
    id: 'life-claim',
    category: 'Life / Term Insurance',
    badge: 'Critical High-Value',
    title: 'Life Insurance Death Claim Repudiation',
    rejectionReason: 'Insurer rejected term or life policy claim citing non-disclosure of medical history or lifestyle habits.',
    regulatoryGround: 'Section 45 of Insurance Act 1938 states that no life insurance policy can be called in question on any ground whatsoever after the expiry of 3 years from policy issuance.',
    statutoryRule: 'Section 45, Insurance Act 1938 (3-Year Absolute Incontestability)',
    recoveryPotential: 'High',
    recommendedRoute: ['Policy Age Audit (Section 45)', 'Bima Bharosa Escalation', 'Ombudsman / DCDRC Filing'],
  },
];

export default function ClaimTriageFlowchart() {
  const [selectedCaseId, setSelectedCaseId] = useState<string>('health-ped');

  const activeCase = triageCases.find((c) => c.id === selectedCaseId) || triageCases[0];

  return (
    <section className="py-20 lg:py-24 bg-gradient-to-b from-white via-[#FAFBF7] to-white border-b border-[#EEF0E3] relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-[#E8F0FA]/40 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#7A8450] animate-pulse"></span>
            Self-Diagnosis Flowchart
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#14375F] mb-4">
            Can Your Insurance Claim Be Recovered?
          </h2>
          <p className="text-lg md:text-xl text-[#5B6675] max-w-3xl mx-auto leading-relaxed">
            Select the reason your insurance claim was rejected or deducted. See the legal grounds, regulatory rules, and recovery path.
          </p>
        </div>

        {/* Diagnostic Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {triageCases.map((item) => {
            const isSelected = selectedCaseId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedCaseId(item.id)}
                className={`text-left p-5 rounded-2xl border transition-all duration-300 relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-[#1F4E8C] shadow-lg ring-2 ring-[#1F4E8C]/20 -translate-y-1'
                    : 'bg-[#FAFBF7] border-[#CAD2A9] hover:bg-white hover:border-[#7A8450]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-[#7A8450] uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9]">
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="font-serif font-bold text-sm sm:text-base text-[#1B2430] leading-snug">
                    {item.title}
                  </h4>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#1F4E8C]">
                  <span>Explore Flowchart</span>
                  <span>{isSelected ? '● Active' : '→'}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Visual Dynamic Flowchart Diagram Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#CAD2A9] shadow-lg">
          
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#EEF0E3] mb-8">
            <div>
              <span className="text-xs font-bold text-[#7A8450] uppercase tracking-wider">
                Diagnosis for: {activeCase.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#14375F] mt-0.5">
                {activeCase.title}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#5B6675]">Recovery Potential:</span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9]">
                {activeCase.recoveryPotential}
              </span>
            </div>
          </div>

          {/* Connected Flowchart Nodes */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative items-stretch">
            
            {/* Flowchart Node 1: The Problem */}
            <div className="bg-[#FAFBF7] rounded-2xl p-6 border border-[#CAD2A9] relative flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-xs">
                    01
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-red-700">
                    Insurer Repudiation Ground
                  </span>
                </div>
                <p className="text-sm text-[#5B6675] leading-relaxed">
                  {activeCase.rejectionReason}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#CAD2A9]/50 text-xs text-gray-500 font-medium">
                Commonly issued in automated form rejection letters.
              </div>
            </div>

            {/* Flowchart Node 2: Regulatory Law */}
            <div className="bg-[#F4F6EE] rounded-2xl p-6 border-2 border-[#7A8450]/60 relative flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-7 h-7 rounded-full bg-[#7A8450] text-white flex items-center justify-center font-bold text-xs">
                    02
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4F5733]">
                    Governing Law &amp; Precedent
                  </span>
                </div>
                <p className="text-sm text-[#1B2430] font-medium leading-relaxed mb-3">
                  {activeCase.regulatoryGround}
                </p>
              </div>
              <div className="mt-3 pt-3 border-t border-[#CAD2A9] text-xs text-[#4F5733] font-semibold flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-[#7A8450]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {activeCase.statutoryRule}
              </div>
            </div>

            {/* Flowchart Node 3: Nivaran Recovery Path */}
            <div className="bg-[#E8F0FA] rounded-2xl p-6 border-2 border-[#1F4E8C] relative flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-7 h-7 rounded-full bg-[#1F4E8C] text-white flex items-center justify-center font-bold text-xs">
                    03
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#14375F]">
                    Nivaran Recovery Pathway
                  </span>
                </div>
                
                <div className="space-y-2 mt-2">
                  {activeCase.recommendedRoute.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-white/80 p-2 rounded-xl text-xs font-semibold text-[#14375F] border border-blue-200">
                      <span className="w-4 h-4 rounded-full bg-[#1F4E8C] text-white flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-blue-200">
                <Link
                  href="/#contact"
                  className="w-full inline-flex items-center justify-center bg-[#1F4E8C] text-white rounded-xl py-2.5 px-4 font-semibold text-xs sm:text-sm hover:bg-[#14375F] transition-all shadow-sm"
                >
                  Request Review for this Case
                  <svg className="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>

          </div>

          {/* Bottom Trust Assurance */}
          <div className="mt-8 pt-6 border-t border-[#EEF0E3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5B6675]">
            <span className="flex items-center gap-2 text-[#4F5733] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#7A8450]"></span>
              Case evaluated under IRDAI Master Circulars and Insurance Ombudsman Precedents.
            </span>
            <span className="font-semibold text-[#1F4E8C]">
              One-time Registration ₹2,499 (all costs incl. GST) charged only after case acceptance.
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
