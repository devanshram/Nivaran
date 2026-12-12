'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface TestimonialItem {
  id: number;
  name: string;
  tagline: string;
  location: string;
  excerpt: string;
  full: string;
  image: string;
  hasMore: boolean;
}

const testimonials: TestimonialItem[] = [
  {
    id: 1,
    name: 'Sujata R.',
    tagline: 'Cashless & Reimbursement Support',
    location: 'Maharashtra',
    image: '/testimonials/testimonial-1.jpeg',
    excerpt: 'Parag Chandan handled our entire health claim, both cashless and reimbursement. They collected all documents from us and even got papers directly from the hospital when the insurer raised a query. When part of our claim was deducted, they followed up and got it sorted.',
    full: 'Parag Chandan handled our entire health claim, both cashless and reimbursement. They collected all documents from us and even got papers directly from the hospital when the insurer raised a query. When part of our claim was deducted, they followed up and got it sorted. Truly stress-free service. Highly recommended!',
    hasMore: true,
  },
  {
    id: 2,
    name: 'Tukaram A.',
    tagline: 'Cashless Hospital Claim Approval',
    location: 'Maharashtra',
    image: '/testimonials/testimonial-2.jpeg',
    excerpt: 'कॅशलेस क्लेम पूर्ण झाला. हॉस्पिटल ने काहीच रुपये नाही घेतले. तुम्ही खूप सहकार्य केले त्याबद्दल मनापासून आभार. (Cashless claim was completed smoothly without any out-of-pocket hospital expense. Heartfelt thanks for all the support!)',
    full: 'कॅशलेस क्लेम पूर्ण झाला. हॉस्पिटल ने काहीच रुपये नाही घेतले. तुम्ही खूप सहकार्य केले त्याबद्दल मनापासून आभार. (Cashless claim was approved and completed smoothly. The hospital did not take any money out-of-pocket. Heartfelt gratitude for all your extensive support throughout the process!)',
    hasMore: true,
  },
  {
    id: 3,
    name: 'Mrs. Maranna M.',
    tagline: 'Top-Up Policy Claim Settlement',
    location: 'India',
    image: '/testimonials/testimonial-3.jpeg',
    excerpt: 'I would like to extend a personal thank you to you for your role in getting the claim accomplished and for your kind understanding of my circumstance through my process of grief and healing. Thank you for your empathy.',
    full: 'This is to let you know that I received the claim settlement. I would like to extend a personal thank you to you for your role in getting the same accomplished and for your kind understanding of my circumstance. I shall get in touch with you to take over the files which you have agreed to keep safely as valuable souvenirs through my process of grief and healing. Thank you for your empathy. Regards, Mrs. Maranna M.',
    hasMore: true,
  },
  {
    id: 4,
    name: 'Pooja S.',
    tagline: 'Hospital Claim Settlement Follow-Up',
    location: 'India',
    image: '/testimonials/testimonial-4.jpeg',
    excerpt: 'Paragbhai, yes papa has received the claim amount. Very satisfied with the claim process. Thank you!',
    full: 'Paragbhai, yes papa has received the claim amount. Settled on time and without hassle. Very satisfied with the claim process. Yes Paragbhai, thank you so much for following up and resolving everything for our family.',
    hasMore: true,
  },
  {
    id: 5,
    name: 'Ravindra A.',
    tagline: 'Overseas / Medical Claim Assistance',
    location: 'India',
    image: '/testimonials/testimonial-5.jpeg',
    excerpt: 'The claim deduction and itemised breakdown were reviewed and settled cleanly. Thanks a lot for all your dedication!',
    full: 'Forwarded the settlement breakdown with deductions and payable amount. Settled! Thanks a lot for your continuous follow-up and making sure all documentation was in order.',
    hasMore: true,
  },
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [modalImage, setModalImage] = useState<string | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (isHovered || expandedIndex !== null || modalImage !== null) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isHovered, expandedIndex, modalImage]);

  const goTo = (index: number) => {
    setCurrentIndex(index);
    setExpandedIndex(null);
  };
  const next = () => goTo((currentIndex + 1) % testimonials.length);
  const prev = () => goTo((currentIndex - 1 + testimonials.length) % testimonials.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        next();
      } else {
        prev();
      }
    }
    setTouchStartX(null);
  };

  const current = testimonials[currentIndex];
  const isExpanded = expandedIndex === currentIndex;

  return (
    <section
      id="testimonials"
      className="py-24 bg-[#FAFBF7] border-y border-[#EEF0E3]"
      aria-label="Customer testimonials"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] border border-[#CAD2A9] text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#7A8450]"></span>
            Real Customer Experiences
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#1B2430]">
            Stories of Relief &amp; Reassurance
          </h2>
          <p className="mt-3 text-[#5B6675] text-base sm:text-lg max-w-2xl mx-auto">
            Authentic feedback and messages from customers we have assisted through their health insurance claims.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="region"
          aria-label="Testimonials carousel"
          aria-roledescription="carousel"
        >
          {/* Main Card with Split Layout: Quote + Real Screenshot */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 shadow-sm border border-[#EEF0E3] min-h-[320px] sm:min-h-[360px] mx-0 sm:mx-8 md:mx-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
              
              {/* Left Column: Text & Attribution (7 cols) */}
              <div className="md:col-span-7 flex flex-col justify-between h-full">
                <div>
                  {/* Tagline */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF0E3] text-[#4F5733] text-xs font-semibold mb-4">
                    <span>{current.tagline}</span>
                  </div>

                  {/* Quote mark */}
                  <svg
                    className="w-8 h-8 text-[#EEF0E3] mb-4"
                    fill="currentColor"
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                  >
                    <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                  </svg>

                  <p className="text-[#1B2430] text-base sm:text-lg leading-relaxed font-light italic">
                    &ldquo;{isExpanded ? current.full : current.excerpt}&rdquo;
                  </p>

                  {current.hasMore && (
                    <button
                      onClick={() => setExpandedIndex(isExpanded ? null : currentIndex)}
                      className="mt-3 text-sm font-semibold text-[#1F4E8C] hover:text-[#14375F] underline underline-offset-2 transition-colors block"
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? 'Read less' : 'Read full experience'}
                    </button>
                  )}
                </div>

                {/* Attribution */}
                <div className="mt-8 pt-6 border-t border-[#EEF0E3] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full bg-[#1F4E8C] text-white flex items-center justify-center font-bold text-sm flex-shrink-0"
                      aria-hidden="true"
                    >
                      {current.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-[#1B2430] text-sm">{current.name}</p>
                      <p className="text-xs text-[#5B6675]">{current.location} • Health Insurance Claim</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setModalImage(current.image)}
                    className="text-xs text-[#7A8450] hover:text-[#4F5733] font-semibold underline underline-offset-2 flex items-center gap-1"
                    title="Click to view full message"
                  >
                    <span>View screenshot</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Right Column: Clickable Image Thumbnail (5 cols) */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div
                  onClick={() => setModalImage(current.image)}
                  className="relative cursor-pointer group/img rounded-2xl overflow-hidden border-2 border-[#CAD2A9] shadow-md hover:shadow-xl transition-all duration-300 max-w-[280px] bg-[#FAFBF7]"
                  title="Click to zoom testimonial"
                >
                  <Image
                    src={current.image}
                    alt={`Real customer testimonial screenshot ${currentIndex + 1}`}
                    width={400}
                    height={350}
                    className="w-full h-[260px] object-cover object-top group-hover/img:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover/img:bg-black/40 transition-colors flex items-center justify-center">
                    <span className="bg-white/95 text-[#14375F] text-xs font-semibold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 transform group-hover/img:scale-105 transition-transform">
                      <svg className="w-3.5 h-3.5 text-[#1F4E8C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                      </svg>
                      Click to Enlarge
                    </span>
                  </div>
                </div>
                <span className="text-[11px] text-[#5B6675] mt-2 font-medium">
                  Verified message received from customer
                </span>
              </div>

            </div>
          </div>

          {/* Prev / Next buttons — desktop & tablet side arrows */}
          <button
            onClick={prev}
            className="hidden sm:flex absolute -left-2 sm:left-0 md:-left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-full shadow-md border border-[#CAD2A9] text-[#14375F] hover:bg-[#EEF0E3] items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#1F4E8C] z-10"
            aria-label="Previous testimonial"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={next}
            className="hidden sm:flex absolute -right-2 sm:right-0 md:-right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-full shadow-md border border-[#CAD2A9] text-[#14375F] hover:bg-[#EEF0E3] items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#1F4E8C] z-10"
            aria-label="Next testimonial"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Mobile controls & Dot navigation */}
        <div className="flex justify-center items-center gap-3 mt-6 sm:mt-8" role="tablist" aria-label="Testimonial navigation">
          {/* Mobile prev button */}
          <button
            onClick={prev}
            className="sm:hidden p-2 rounded-full border border-[#CAD2A9] bg-white text-[#14375F] active:bg-[#EEF0E3] transition-colors"
            aria-label="Previous testimonial"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                role="tab"
                aria-selected={i === currentIndex}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1F4E8C] focus:ring-offset-2 ${
                  i === currentIndex
                    ? 'w-6 sm:w-7 h-2 sm:h-2.5 bg-[#1F4E8C]'
                    : 'w-2 sm:w-2.5 h-2 sm:h-2.5 bg-[#CAD2A9] hover:bg-[#7A8450]'
                }`}
              />
            ))}
          </div>

          {/* Mobile next button */}
          <button
            onClick={next}
            className="sm:hidden p-2 rounded-full border border-[#CAD2A9] bg-white text-[#14375F] active:bg-[#EEF0E3] transition-colors"
            aria-label="Next testimonial"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-[#5B6675]/70 mt-8 max-w-lg mx-auto">
          Testimonials reflect individual customer experiences. Claim outcomes vary based on policy terms, insurer procedures, and specific hospitalisation details.
        </p>
      </div>

      {/* Lightbox Modal */}
      {modalImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged testimonial screenshot"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200"
          onClick={() => setModalImage(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[92vh] bg-white rounded-2xl overflow-hidden shadow-2xl p-2 sm:p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalImage(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-9 h-9 sm:w-10 sm:h-10 bg-black/70 hover:bg-black/95 text-white rounded-full flex items-center justify-center transition-colors shadow-md active:scale-95"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="max-h-[82vh] overflow-y-auto rounded-xl">
              <Image
                src={modalImage}
                alt="Enlarged customer testimonial screenshot"
                width={700}
                height={900}
                className="w-full h-auto object-contain mx-auto"
              />
            </div>
            <p className="text-center text-[11px] sm:text-xs text-[#5B6675] py-2">
              Verified customer feedback screenshot. Click anywhere outside or the &times; button to close.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
