'use client';

import React, { useState, useEffect, useRef } from 'react';

const FloatingCTA = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolledToProcess, setHasScrolledToProcess] = useState(false);
  const [popupDismissed, setPopupDismissed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Detect when user scrolls to "Our Process" section
  useEffect(() => {
    const target = document.getElementById('our-process');
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasScrolledToProcess(true);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(target);

    // Fallback scroll listener in case threshold trigger is missed
    const handleScroll = () => {
      const rect = target.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.85 && rect.bottom >= 0) {
        setHasScrolledToProcess(true);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const showPopup = hasScrolledToProcess && !popupDismissed && !isOpen;

  return (
    <div 
      ref={containerRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end"
    >
      {/* Scroll-triggered "Contact Us" Popup Card */}
      <div
        role="dialog"
        aria-label="Need claim assistance?"
        aria-hidden={!showPopup}
        className={`w-[calc(100vw-2rem)] max-w-[340px] sm:max-w-[360px] bg-white rounded-2xl shadow-2xl border border-[#CAD2A9] p-5 mb-3 transition-all duration-500 ease-out origin-bottom-right ${
          showPopup
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 translate-y-4 pointer-events-none hidden'
        }`}
      >
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EEF0E3] text-[#4F5733] text-[11px] font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            Claim Support
          </span>
          <button
            onClick={() => setPopupDismissed(true)}
            aria-label="Dismiss claim assistance popup"
            className="text-gray-400 hover:text-gray-600 p-1 -mr-1 -mt-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <h4 className="text-base font-serif font-bold text-[#1B2430] leading-snug mb-1.5">
          Need help navigating your claim?
        </h4>
        <p className="text-xs text-[#5B6675] leading-relaxed mb-4">
          Connect directly with Nivaran for pre-authorisation assistance, document verification, or insurer query support.
        </p>

        <div className="flex flex-col gap-2">
          {/* WhatsApp Primary Button */}
          <a
            href="https://wa.me/919422545006"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm"
          >
            <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span>Chat on WhatsApp</span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            {/* Direct Call Button */}
            <a
              href="tel:+919422545006"
              className="flex items-center justify-center gap-1.5 bg-[#FAFBF7] hover:bg-[#EEF0E3] text-[#14375F] border border-[#CAD2A9] py-2 px-2 rounded-xl text-xs font-semibold transition-colors text-center"
            >
              <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>Call Us</span>
            </a>

            {/* Case Form Link */}
            <a
              href="#contact"
              onClick={() => setPopupDismissed(true)}
              className="flex items-center justify-center gap-1.5 bg-[#1F4E8C] hover:bg-[#14375F] text-white py-2 px-2 rounded-xl text-xs font-semibold transition-colors text-center"
            >
              <span>Fill Form &rarr;</span>
            </a>
          </div>
        </div>
      </div>

      {/* Manual Expanded Menu Options */}
      <div 
        className={`flex flex-col gap-3 mb-3 transition-all duration-300 origin-bottom-right motion-safe:transform-gpu ${
          isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
        }`}
        role="group"
        aria-label="Contact Options"
        aria-hidden={!isOpen}
      >
        <a 
          href="#contact"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-3 bg-white px-4 py-3 rounded-full shadow-lg border border-gray-100 hover:bg-off-white transition-colors"
        >
          <span className="font-medium text-text-primary whitespace-nowrap">Fill Form</span>
          <div className="w-8 h-8 rounded-full bg-blue-tint flex items-center justify-center text-blue-primary">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
        </a>

        <a 
          href="https://wa.me/919422545006"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-white px-4 py-3 rounded-full shadow-lg border border-gray-100 hover:bg-off-white transition-colors"
        >
          <span className="font-medium text-text-primary whitespace-nowrap">WhatsApp</span>
          <div className="w-8 h-8 rounded-full bg-[#E5F7ED] flex items-center justify-center text-[#25D366]">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </div>
        </a>

        <a 
          href="tel:+919422545006"
          className="flex items-center gap-3 bg-white px-4 py-3 rounded-full shadow-lg border border-gray-100 hover:bg-off-white transition-colors"
        >
          <span className="font-medium text-text-primary whitespace-nowrap">Call Us</span>
          <div className="w-8 h-8 rounded-full bg-blue-tint flex items-center justify-center text-blue-primary">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
        </a>
      </div>

      {/* Main Trigger Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          if (showPopup) setPopupDismissed(true);
        }}
        aria-expanded={isOpen}
        aria-label="Toggle contact options"
        className="flex items-center gap-2 bg-[#1F4E8C] hover:bg-[#14375F] text-white px-4 md:px-5 py-3 rounded-full shadow-xl transition-all duration-300 hover:shadow-2xl group"
      >
        <span className="font-medium text-sm hidden sm:inline">Free Case Review</span>
        <span className="font-medium text-sm sm:hidden">Contact</span>
        <div className="relative w-5 h-5">
          <div className={`absolute inset-0 transition-transform duration-300 ${isOpen ? 'rotate-90 scale-0' : 'rotate-0 scale-100'}`}>
            <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 text-[#25D366]">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </div>
          <div className={`absolute inset-0 transition-transform duration-300 ${isOpen ? 'rotate-0 scale-100' : '-rotate-90 scale-0'}`}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </div>
      </button>
    </div>
  );
};

export default FloatingCTA;
