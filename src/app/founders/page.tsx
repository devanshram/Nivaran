import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Our Founder & Story — Parag Rajesh Chandan | Nivaran',
  description: 'Learn the story behind Nivaran, founded by Parag Rajesh Chandan to help health insurance policyholders across India navigate claims with clarity, empathy, and professional guidance.',
};

export default function FoundersPage() {
  const services = [
    {
      title: 'Cashless Claim Assistance',
      tagline: 'When you need urgent approval at the hospital.',
      description: 'Support through pre-authorisation paperwork, query resolution, and direct coordination with TPAs to avoid out-of-pocket delays.',
    },
    {
      title: 'Reimbursement Claim Support',
      tagline: 'When submitting medical bills after discharge.',
      description: 'Compiling discharge summaries, hospital receipts, investigation reports, and doctor certificates for a complete submission.',
    },
    {
      title: 'Claim Deduction Review',
      tagline: 'When the settlement falls short of your bills.',
      description: 'Reviewing non-medical deductions, room rent caps, co-pays, and proportional deductions to clarify options for representation.',
    },
    {
      title: 'Insurer Query Resolution',
      tagline: 'When additional documents or clarifications are requested.',
      description: 'Translating complex medical queries and drafting clear, accurate replies within insurer-stipulated deadlines.',
    },
    {
      title: 'Claim Follow-Up & Guidance',
      tagline: 'When your claim remains pending without updates.',
      description: 'Tracking status across insurance portals and TPAs to keep you informed until your claim is processed.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-grow">
        
        {/* 1. Hero Section */}
        <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAFBF7] to-white border-b border-[#EEF0E3]">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-5">
              Leadership &amp; Founder • Established 2019
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#1B2430] mb-6 leading-tight">
              Insurance difficulties shouldn&apos;t leave you feeling helpless.
            </h1>
            <p className="text-lg sm:text-xl text-[#5B6675] max-w-3xl mx-auto leading-relaxed">
              Founded in 2019 by <strong className="text-[#1B2430] font-semibold">Parag Rajesh Chandan</strong> with a simple, enduring purpose: to help individuals and families navigate challenging health insurance claim situations with clarity, care, and informed guidance.
            </p>
          </div>
        </section>

        {/* 2. Our Story Section with Photo */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Story Text (7 cols) */}
            <div className="md:col-span-7">
              <div className="inline-block px-3 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-bold uppercase tracking-wider mb-4">
                Our Story
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#1B2430] mb-4 sm:mb-6 leading-tight">
                Why Nivaran Was Founded
              </h2>
              <div className="text-[#5B6675] text-sm sm:text-base lg:text-lg leading-relaxed space-y-4 sm:space-y-5">
                <p>
                  <strong className="text-[#1B2430]">Nivaran was established in 2019</strong> by Parag Rajesh Chandan after witnessing first-hand the distress patients and families endure when dealing with complicated hospital claim procedures.
                </p>
                <p>
                  Health insurance is meant to provide financial security during critical moments. Yet, during an unexpected hospitalisation or upon discharge, policyholders are often confronted with opaque document checklists, multiple query rounds from TPAs, and confusing deduction letters.
                </p>
                <p>
                  For many families, medical emergencies already drain their emotional energy. Managing complicated insurance jargon and administrative back-and-forth alone makes an already overwhelming situation far more stressful.
                </p>
                <p>
                  Nivaran exists to bridge this gap — providing hands-on, empathetic claim assistance so policyholders never have to navigate the insurance labyrinth unsupported.
                </p>
                <div className="bg-[#FAFBF7] border-l-4 border-[#7A8450] p-4 sm:p-5 rounded-r-2xl mt-6">
                  <p className="font-semibold text-[#14375F] text-base sm:text-lg">
                    Our belief is simple: every claimant deserves clear answers, respectful guidance, and a transparent claims process.
                  </p>
                </div>
              </div>
            </div>

            {/* Photo Column (5 cols) */}
            <div className="md:col-span-5 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1F4E8C]/20 to-[#7A8450]/15 rounded-3xl filter blur-xl transform scale-98 -z-10" />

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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A2C] via-[#0B1A2C]/30 to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-[#EEF0E3] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-1.5 border border-white/20 shadow-xs">
                      Founder &amp; Principal Consultant
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white leading-tight">
                      Parag Rajesh Chandan
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 mt-1 leading-snug font-light">
                      Guiding claimants across India since 2019
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 3. The Journey Behind Nivaran */}
        <section className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAFBF7] border-y border-[#EEF0E3]">
          <div className="max-w-6xl mx-auto">
            
            <div className="text-center mb-10 sm:mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-3">
                Founder&apos;s Perspective
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#1B2430] leading-tight max-w-3xl mx-auto">
                A mission rooted in patient advocacy &amp; transparency.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* Photo Frame (5 cols) */}
              <div className="md:col-span-5 relative order-2 md:order-1">
                <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white group">
                  <Image
                    src="/images/insurance_advocacy.jpg"
                    alt="Reviewing health insurance claim documents"
                    width={600}
                    height={500}
                    className="w-full h-[320px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14375F]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#EEF0E3]">Health Insurance Claim Assistance</span>
                    <p className="text-sm font-semibold text-white">
                      Cashless • Reimbursement • Query Assistance • Deductions
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4 text-center">
                  <div className="bg-white border border-[#CAD2A9] rounded-xl py-2.5 px-2">
                    <p className="text-sm sm:text-base font-bold font-serif text-[#1F4E8C]">5+ Years</p>
                    <p className="text-[11px] sm:text-xs text-[#5B6675]">Serving Claimants</p>
                  </div>
                  <div className="bg-white border border-[#CAD2A9] rounded-xl py-2.5 px-2">
                    <p className="text-sm sm:text-base font-bold font-serif text-[#7A8450]">₹2,499</p>
                    <p className="text-[11px] sm:text-xs text-[#5B6675]">Transparent Fee (incl. GST)</p>
                  </div>
                </div>
              </div>

              {/* Founder Narrative (7 cols) */}
              <div className="md:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-[#CAD2A9]/60 shadow-xs order-1 md:order-2">
                <div className="text-[#5B6675] text-base sm:text-lg leading-relaxed space-y-5">
                  <p>
                    Parag Rajesh Chandan&apos;s professional journey began as an insurance advisor, giving him extensive firsthand insight into how insurance operations, third-party administrators (TPAs), and claim adjudication mechanisms work across India.
                  </p>
                  <p>
                    Throughout his career, he saw a recurring challenge: while purchasing a health policy is simple, navigating a claim during a hospitalisation often becomes confusing and difficult for patients and their families.
                  </p>
                  <p>
                    Claimants frequently struggle to collect specific medical certificates, interpret rejection or deduction clauses, or formulate clear responses to complex insurer queries.
                  </p>
                  <p>
                    Recognising this critical need for dedicated claim assistance, Parag established Nivaran to offer structured, professional, and compassionate support throughout the entire claims cycle.
                  </p>
                  <div className="bg-[#F4F6EE] border-l-4 border-[#1F4E8C] p-5 rounded-r-2xl mt-4">
                    <p className="font-semibold text-[#1F4E8C] text-base sm:text-lg">
                      &ldquo;When health is at stake, people need dependable guidance and calm reassurance — not confusing paperwork and endless delays.&rdquo;
                    </p>
                    <p className="text-xs font-semibold text-[#5B6675] mt-2">— Parag Rajesh Chandan, Founder</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* 4. Services Overview */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-block px-3 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-bold uppercase tracking-wider mb-3">
              Services Offered
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B2430] mb-4">
              Comprehensive Health Insurance Claim Support
            </h2>
            <p className="text-base sm:text-lg text-[#5B6675] max-w-2xl mx-auto">
              Empathetic, structured assistance to make your claim journey straightforward and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <div key={i} className="bg-[#FAFBF7] rounded-3xl p-7 border border-[#EEF0E3] shadow-2xs flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#1B2430] mb-1">{svc.title}</h3>
                  <p className="text-xs font-semibold text-[#7A8450] mb-3">{svc.tagline}</p>
                  <p className="text-sm text-[#5B6675] leading-relaxed">{svc.description}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-gray-200/60">
                  <Link href="/#contact" className="text-xs font-semibold text-[#1F4E8C] hover:text-[#14375F]">
                    Consult Nivaran &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Consultation & CTA */}
        <section className="py-20 bg-[#F4F6EE] border-t border-[#CAD2A9] px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-block px-3.5 py-1 rounded-full bg-white text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-4">
              Consultation &amp; Support
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1B2430] mb-6 leading-tight">
              Get Professional Support for Your Claim.
            </h2>
            <p className="text-lg text-[#5B6675] mb-8 leading-relaxed max-w-2xl mx-auto">
              You don&apos;t have to navigate a complicated health insurance claim on your own. Nivaran is here to assist you with document reviews, query responses, and systematic follow-up.
            </p>

            <div className="bg-white rounded-2xl p-6 border border-[#CAD2A9] max-w-md mx-auto mb-8 shadow-xs">
              <span className="text-xs font-semibold text-[#5B6675] uppercase tracking-wider">Registration Fee</span>
              <div className="text-4xl font-serif font-bold text-[#1F4E8C] my-1">₹2,499</div>
              <p className="text-xs text-[#7A8450] font-medium">All costs are inclusive of GST • Charged only after case review &amp; acceptance</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Link
                href="/#contact"
                className="w-full sm:w-auto bg-[#1F4E8C] text-white px-8 py-4 rounded-2xl font-semibold text-base hover:bg-[#14375F] transition-all shadow-sm"
              >
                Get Started
              </Link>
              <a
                href="https://wa.me/919422545006"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto border-2 border-[#7A8450] text-[#4F5733] bg-white hover:bg-[#EEF0E3] px-8 py-4 rounded-2xl font-semibold text-base transition-all"
              >
                Talk to Nivaran
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
