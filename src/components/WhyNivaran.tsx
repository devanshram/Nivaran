import React from 'react';

const WhyNivaran = () => {
  const features = [
    {
      title: 'Informed Guidance',
      icon: (
        <svg className="w-7 h-7 text-[#1F4E8C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      description: 'We bridge the gap between complicated insurance clauses and the people who need to understand them, translating technical jargon into clear, actionable options.',
    },
    {
      title: 'Transparent Fees',
      icon: (
        <svg className="w-7 h-7 text-[#7A8450]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      description: 'One-time registration of ₹2,499 (all costs are including GST), charged only after case acceptance. Transparent terms with zero hidden charges or surprise deductions.',
    },
    {
      title: 'Care & Human Empathy',
      icon: (
        <svg className="w-7 h-7 text-[#1F4E8C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      description: 'Behind every claim is a person, a family, or years of hard-earned savings. We listen to your struggle and make sure you never face the uncertainty alone.',
    },
    {
      title: 'Pan-India Representation',
      icon: (
        <svg className="w-7 h-7 text-[#7A8450]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      description: 'Helping policyholders across India stand up for fair consideration before insurer grievance redressal, IRDAI Bima Bharosa, and the Insurance Ombudsman.',
    },
  ];

  return (
    <section id="why-nivaran" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAFBF7] border-b border-[#EEF0E3]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-3">
            Our Purpose &amp; Commitment
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#1B2430] font-bold mb-4">
            Helping people stand up for what they deserve.
          </h2>
          <p className="text-lg text-[#5B6675] max-w-3xl mx-auto leading-relaxed">
            Our purpose is to help people protect their interests, seek fair consideration, and ensure that a lack of information never leaves them feeling powerless.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xs p-8 sm:p-10 hover:-translate-y-1 transition-all duration-300 border border-[#CAD2A9]/50 flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 bg-[#EEF0E3] rounded-2xl flex items-center justify-center mb-6 shadow-2xs border border-[#CAD2A9]">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-[#1B2430] mb-3">{feature.title}</h3>
                <p className="text-[#5B6675] leading-relaxed text-sm sm:text-base">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyNivaran;
