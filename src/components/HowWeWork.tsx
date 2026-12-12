'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface EscalationLevel {
  level: number;
  title: string;
  authority: string;
  statutoryLimit: string;
  bindingPower: string;
  description: string;
  nivaranRole: string;
  badgeColor: string;
}

const escalationLevels: EscalationLevel[] = [
  {
    level: 1,
    title: 'Tier 1 • Insurer Grievance Redressal Cell (GRO)',
    authority: 'Internal Grievance Officer of the Insurance Company',
    statutoryLimit: '15 Days Statutory Window',
    bindingPower: 'Reconsideration by Insurer',
    description: 'Every insurer is mandated by IRDAI to maintain a Grievance Redressal Cell. We file a comprehensive legal reply disputing the rejection or deduction.',
    nivaranRole: 'We audit policy clauses, compile omitted medical/technical proof, and draft a formal representation challenging arbitrary repudiation.',
    badgeColor: 'bg-blue-50 text-[#1F4E8C] border-blue-200',
  },
  {
    level: 2,
    title: 'Tier 2 • IRDAI Bima Bharosa (IGMS)',
    authority: 'Insurance Regulatory and Development Authority of India',
    statutoryLimit: '15–30 Days Tracking',
    bindingPower: 'Regulatory Oversight & Scrutiny',
    description: 'If the insurer fails to respond within 15 days or rejects the grievance unsatisfactorily, the matter is registered on IRDAI’s official Bima Bharosa portal.',
    nivaranRole: 'We register the dispute with exact IRDAI regulatory violation codes, generating an official token that the insurer must answer under regulatory supervision.',
    badgeColor: 'bg-[#EEF0E3] text-[#4F5733] border-[#CAD2A9]',
  },
  {
    level: 3,
    title: 'Tier 3 • Insurance Ombudsman Scheme',
    authority: 'Quasi-Judicial Authority under Executive Ombudsman Rules 2017',
    statutoryLimit: 'Up to ₹50 Lakhs Jurisdiction',
    bindingPower: 'Legally Binding on Insurer',
    description: 'An independent forum created by the Government of India. The Ombudsman’s award is legally binding on the insurance company within 30 days of acceptance.',
    nivaranRole: 'We prepare the complete Ombudsman petition (Form VI-A), compile the evidence dossier, and guide you through the conciliation/hearing process.',
    badgeColor: 'bg-amber-50 text-amber-900 border-amber-300',
  },
  {
    level: 4,
    title: 'Tier 4 • Consumer Dispute Commission (DCDRC)',
    authority: 'District/State Consumer Disputes Redressal Commission',
    statutoryLimit: 'As per Consumer Protection Act 2019',
    bindingPower: 'Judicial Court Order with Compensation',
    description: 'For cases exceeding Ombudsman jurisdiction or requiring civil examination with claims for mental agony and interest.',
    nivaranRole: 'We assist with legal drafting, documentation packaging, and advocate referrals for formal court filing.',
    badgeColor: 'bg-gray-100 text-gray-800 border-gray-300',
  },
];

export default function HowWeWork() {
  const [selectedLevel, setSelectedLevel] = useState<number>(1);

  const active = escalationLevels.find((l) => l.level === selectedLevel) || escalationLevels[0];

  return (
    <section id="how-we-work" className="py-20 lg:py-24 bg-[#FAFBF7] w-full border-b border-[#EEF0E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#7A8450] animate-pulse"></span>
            Institutional Representation Matrix
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#14375F] font-bold mb-4">
            How We Work &amp; Escalate Your Case
          </h2>
          <p className="text-lg md:text-xl text-[#5B6675] max-w-3xl mx-auto leading-relaxed">
            We don’t stop at customer care. We follow India’s statutory multi-tier escalation hierarchy to ensure your claim receives fair consideration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Visual Escalation Flowchart (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#CAD2A9] shadow-sm">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#EEF0E3]">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#14375F]">
                  Multi-Tier Escalation Hierarchy
                </h3>
                <span className="text-xs font-semibold text-[#7A8450] bg-[#EEF0E3] px-3 py-1 rounded-full border border-[#CAD2A9]">
                  Statutory Flowchart
                </span>
              </div>

              {/* Vertical Interactive Flowchart Sequence */}
              <div className="space-y-3 relative">
                {escalationLevels.map((item, index) => {
                  const isCurrent = selectedLevel === item.level;
                  return (
                    <div key={item.level} className="relative">
                      {/* Flowchart connecting line between items */}
                      {index < escalationLevels.length - 1 && (
                        <div className="absolute left-6 top-14 bottom-[-16px] w-0.5 bg-[#CAD2A9] z-0 flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#7A8450] animate-ping" />
                        </div>
                      )}

                      {/* Clickable tier node */}
                      <button
                        onClick={() => setSelectedLevel(item.level)}
                        className={`w-full text-left p-4 sm:p-5 rounded-2xl transition-all duration-300 relative z-10 flex items-start gap-4 border ${
                          isCurrent
                            ? 'bg-[#F4F6EE] border-[#1F4E8C] shadow-md ring-2 ring-[#1F4E8C]/15 -translate-y-0.5'
                            : 'bg-white border-[#EEF0E3] hover:border-[#CAD2A9] hover:bg-[#FAFBF7]'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                            isCurrent
                              ? 'bg-[#1F4E8C] text-white shadow-xs'
                              : 'bg-[#EEF0E3] text-[#4F5733]'
                          }`}
                        >
                          L{item.level}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                            <h4 className="font-serif font-bold text-base sm:text-lg text-[#1B2430]">
                              {item.title}
                            </h4>
                            <span className={`text-[10px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full border ${item.badgeColor}`}>
                              {item.statutoryLimit}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#5B6675] line-clamp-1">
                            {item.authority}
                          </p>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Deep-Dive Detail Box for the Selected Level */}
              <div className="mt-8 pt-6 border-t border-[#CAD2A9]/60 bg-gradient-to-br from-[#FAFBF7] to-white p-6 rounded-2xl border border-[#CAD2A9]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1F4E8C] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#1F4E8C]" />
                    Inspecting Level {active.level}: {active.authority}
                  </span>
                  <span className="text-xs font-bold text-[#7A8450]">
                    Power: {active.bindingPower}
                  </span>
                </div>

                <p className="text-sm text-[#5B6675] leading-relaxed mb-4">
                  {active.description}
                </p>

                <div className="bg-white p-3.5 rounded-xl border border-[#CAD2A9]/70">
                  <p className="text-xs font-bold text-[#14375F] uppercase tracking-wider mb-1">
                    How Nivaran Represents You Here:
                  </p>
                  <p className="text-xs sm:text-sm text-[#4F5733] leading-relaxed font-medium">
                    {active.nivaranRole}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Photography & Immediate Contact (5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Visual Photography Frame */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              <div className="relative h-64 sm:h-72 w-full">
                <Image
                  src="/images/insurance_advocacy.jpg"
                  alt="Nivaran legal advocate and insurance analyst reviewing IRDAI claim dossier"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14375F]/85 via-[#14375F]/30 to-transparent" />
                
                {/* Floating pill */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-[#CAD2A9] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#7A8450] animate-pulse" />
                  <span className="text-xs font-bold text-[#14375F]">Institutional Advocacy</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#EEF0E3]">No Policyholder Stands Alone</p>
                  <h4 className="text-lg font-serif font-bold text-white leading-snug">
                    Formal Representation from Grievance to Ombudsman
                  </h4>
                </div>
              </div>

              {/* Direct Reach Out Channels */}
              <div className="p-6 bg-white space-y-3">
                <p className="text-xs font-bold text-[#5B6675] uppercase tracking-wider mb-2">
                  Connect Directly With Our Grievance Advisors
                </p>

                <a 
                  href="tel:+919422545006" 
                  className="flex items-center p-3 rounded-xl bg-[#FAFBF7] border border-[#EEF0E3] hover:border-[#1F4E8C] transition-all group/item"
                >
                  <div className="w-10 h-10 bg-[#E8F0FA] rounded-full flex items-center justify-center text-[#1F4E8C] group-hover/item:bg-[#1F4E8C] group-hover/item:text-white transition-colors mr-3 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#5B6675]">Phone Consultation</p>
                    <p className="font-semibold text-[#1B2430] text-sm">+91 94225 45006</p>
                  </div>
                </a>

                <a 
                  href="https://wa.me/919422545006" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center p-3 rounded-xl bg-[#FAFBF7] border border-[#EEF0E3] hover:border-[#128C7E] transition-all group/item"
                >
                  <div className="w-10 h-10 bg-[#E8F8F5] rounded-full flex items-center justify-center text-[#128C7E] group-hover/item:bg-[#128C7E] group-hover/item:text-white transition-colors mr-3 shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#5B6675]">WhatsApp Instant Chat</p>
                    <p className="font-semibold text-[#1B2430] text-sm">+91 94225 45006</p>
                  </div>
                </a>

                <a 
                  href="mailto:connectnivaran@gmail.com" 
                  className="flex items-center p-3 rounded-xl bg-[#FAFBF7] border border-[#EEF0E3] hover:border-red-400 transition-all group/item"
                >
                  <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-500 group-hover/item:bg-red-500 group-hover/item:text-white transition-colors mr-3 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#5B6675]">Official Case Desk</p>
                    <p className="font-semibold text-[#1B2430] text-sm">connectnivaran@gmail.com</p>
                  </div>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
