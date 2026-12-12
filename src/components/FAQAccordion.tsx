'use client'

import React, { useState } from 'react'

const faqs = [
  {
    question: 'What types of health insurance claims do you assist with?',
    answer: 'We assist with cashless claims at network hospitals, reimbursement claims after discharge, pre-authorisation delays, insurer queries and clarification requests, claim deductions, documentation requirements, and follow-ups on pending claims. Our assistance covers individual and family floater health insurance policies.',
  },
  {
    question: 'What is the registration fee?',
    answer: 'The registration fee is ₹2,499 (inclusive of GST), charged as a one-time fee only after our team reviews and accepts your case. This covers case assessment, documentation review, and coordination support.',
  },
  {
    question: 'What is the 10% success fee and when is it charged?',
    answer: 'A success fee of 10% of the amount recovered (inclusive of GST) is charged only after your claim is successfully settled. If no recovery is made, no success fee is charged.',
  },
  {
    question: 'How do you help with a cashless claim?',
    answer: 'For cashless claims, we help you understand the pre-authorisation process, communicate with the TPA or insurer on documentation requirements, respond to queries they raise, and follow up on pending approvals. The final decision on approval remains with the insurer under your policy terms.',
  },
  {
    question: 'How do you help with a reimbursement claim?',
    answer: 'We help you compile the required documents, understand what the insurer expects, prepare a clear submission, and follow up on the processing status. If a query is raised or the amount is deducted, we help you understand why and what options are available to you.',
  },
  {
    question: 'What documents are typically needed for a health insurance claim?',
    answer: 'Documents generally include your health insurance policy document, hospital discharge summary, doctor\'s prescriptions, diagnostic reports, hospital bills and payment receipts, and any communication received from the insurer or TPA. Do not worry if something is missing — we will guide you through what is needed.',
  },
  {
    question: 'What happens if the insurer raises a query on my claim?',
    answer: 'When an insurer raises a query, they are typically seeking additional documents or clarification. We help you understand what is being asked, identify the appropriate response, and assist you in compiling and submitting the required information within the stipulated timeline.',
  },
  {
    question: 'Do you assist with claim deduction reviews?',
    answer: 'Yes. If your claim has been partially settled or an amount has been deducted, we review the settlement statement, help you understand the reason cited by the insurer, and assist you in exploring whether a representation or reconsideration is appropriate under your policy terms.',
  },
  {
    question: 'How long does the claim assistance process take?',
    answer: 'Timelines vary based on the complexity of the claim and insurer response times. Straightforward cases may be resolved in a few weeks; complex cases involving queries or escalations may take longer. We keep you updated at each stage of the process.',
  },
  {
    question: 'Do you guarantee claim approval or settlement?',
    answer: 'No. The insurer makes all approval and settlement decisions based on your policy terms and medical documentation. We do not guarantee outcomes. What we do is ensure that your claim is presented clearly, relevant documents are in order, and your concerns are communicated properly to the insurer.',
  },
  {
    question: 'How do I get started?',
    answer: 'Reach out through the contact form on this page, call us, or send a message on WhatsApp. Share a brief description of your claim situation and we will let you know how we can assist.',
  },
]

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleAccordion(index)
    }
  }

  return (
    <section id="faq" className="py-16 bg-[var(--off-white)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[var(--blue-deep)] text-center mb-8 sm:mb-10">Frequently Asked Questions</h2>
        <div className="space-y-3 sm:space-y-4" role="region" aria-label="Frequently Asked Questions">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`bg-[var(--white)] rounded-xl sm:rounded-2xl shadow-sm overflow-hidden transition-colors duration-300 ${isOpen ? 'border-l-4 border-[var(--olive)]' : 'border-l-4 border-transparent'}`}
              >
                <div
                  role="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  tabIndex={0}
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex justify-between items-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--blue-primary)] focus:bg-[var(--blue-tint)]"
                  onClick={() => toggleAccordion(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                >
                  <span className="font-semibold text-base sm:text-lg text-[var(--text-primary)] pr-2">{faq.question}</span>
                  <svg 
                    className={`w-5 sm:w-6 h-5 sm:h-6 text-[var(--blue-primary)] transform transition-transform duration-300 flex-shrink-0 ml-2 ${isOpen ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <div 
                  id={`faq-answer-${index}`}
                  role="region"
                  className={`px-4 sm:px-6 transition-all duration-400 ease-in-out overflow-hidden ${isOpen ? 'max-h-[800px] opacity-100 pb-4 sm:pb-5' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-8 text-center text-sm text-[var(--text-secondary)] italic">
          <p>All claim decisions are made by the insurer according to your policy terms. Nivaran assists with the process — we do not guarantee outcomes.</p>
        </div>
      </div>
    </section>
  )
}
