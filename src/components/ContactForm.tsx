'use client';

import React, { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';

const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka",
  "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

const ContactForm = () => {
  const [state, handleSubmit] = useForm('mkjjpkwy');
  const [phoneError, setPhoneError] = useState('');

  const validateAndSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const phone = formData.get('phone') as string;

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setPhoneError('Please enter a valid 10-digit Indian phone number.');
      return;
    }

    setPhoneError('');
    handleSubmit(e);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-text-primary mb-4">Get in Touch</h2>
          <p className="text-lg text-text-secondary">Tell us about your case. We will get back to you within 24 hours.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">Contact Information</h3>
              <p className="text-text-secondary text-sm sm:text-base">Reach out to us directly or drop by our office.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6">
              <div className="flex items-start">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-primary mt-1 mr-3 sm:mr-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div>
                  <p className="font-medium text-text-primary text-sm sm:text-base">Phone</p>
                  <p className="text-text-secondary text-xs sm:text-sm">+91 94225 45006</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 mt-1 mr-3 sm:mr-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <div>
                  <p className="font-medium text-text-primary text-sm sm:text-base">WhatsApp</p>
                  <p className="text-text-secondary text-xs sm:text-sm">+91 94225 45006</p>
                </div>
              </div>

              <div className="flex items-start">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-primary mt-1 mr-3 sm:mr-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="font-medium text-text-primary text-sm sm:text-base">Email</p>
                  <p className="text-text-secondary text-xs sm:text-sm break-all">connectnivaran@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-primary mt-1 mr-3 sm:mr-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="font-medium text-text-primary text-sm sm:text-base">Office Address</p>
                  <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">Venulaxmi Apartment, 699/2A, near Zambre Palace,<br/>Co-op Housing Society, Mukund Nagar,<br/>Pune, Maharashtra 411037</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-off-white rounded-2xl p-5 sm:p-8 md:p-10 shadow-sm border border-gray-100">
            {state.succeeded ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-serif text-text-primary">Thank you!</h3>
                <p className="text-text-secondary">We have received your details and will reach out within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={validateAndSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-primary focus:border-blue-primary transition-colors outline-none"
                      placeholder="Jane Doe"
                    />
                    <ValidationError prefix="Name" field="name" errors={state.errors} className="mt-2 text-sm text-red-600" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-text-primary mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      autoComplete="tel"
                      aria-describedby={phoneError ? "phone-error" : undefined}
                      className={`w-full px-4 py-3 rounded-xl border ${phoneError ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-primary focus:border-blue-primary transition-colors outline-none`}
                      placeholder="9422545006"
                    />
                    {phoneError && (
                      <p id="phone-error" className="mt-2 text-sm text-red-600">{phoneError}</p>
                    )}
                    <ValidationError prefix="Phone" field="phone" errors={state.errors} className="mt-2 text-sm text-red-600" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      autoComplete="email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-primary focus:border-blue-primary transition-colors outline-none"
                      placeholder="jane@example.com"
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-2 text-sm text-red-600" />
                  </div>
                  <div>
                    <label htmlFor="state" className="block text-sm font-medium text-text-primary mb-2">City/State *</label>
                    <select
                      id="state"
                      name="state"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-primary focus:border-blue-primary transition-colors outline-none bg-white"
                    >
                      <option value="">Select State</option>
                      {STATES.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                    <ValidationError prefix="State" field="state" errors={state.errors} className="mt-2 text-sm text-red-600" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="insuranceType" className="block text-sm font-medium text-text-primary mb-2">Insurance Type *</label>
                    <select
                      id="insuranceType"
                      name="insuranceType"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-primary focus:border-blue-primary transition-colors outline-none bg-white"
                    >
                      <option value="">Select Type</option>
                      <option value="Health">Health</option>
                      <option value="Life">Life</option>
                      <option value="Term">Term</option>
                      <option value="Motor">Motor</option>
                      <option value="Travel">Travel</option>
                      <option value="General">General</option>
                      <option value="Other">Other</option>
                    </select>
                    <ValidationError prefix="Insurance Type" field="insuranceType" errors={state.errors} className="mt-2 text-sm text-red-600" />
                  </div>
                  <div>
                    <label htmlFor="issueType" className="block text-sm font-medium text-text-primary mb-2">Issue Type *</label>
                    <select
                      id="issueType"
                      name="issueType"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-primary focus:border-blue-primary transition-colors outline-none bg-white"
                    >
                      <option value="">Select Issue</option>
                      <option value="Rejected Insurance Claim">Rejected Insurance Claim</option>
                      <option value="Short-Settled Claim">Short-Settled Claim</option>
                      <option value="Misleading Policy Concerns">Misleading Policy Concerns</option>
                      <option value="Existing Policy Consultation">Existing Policy Consultation</option>
                      <option value="Insurance Claims Consultancy">Insurance Claims Consultancy</option>
                      <option value="Other">Other</option>
                    </select>
                    <ValidationError prefix="Issue Type" field="issueType" errors={state.errors} className="mt-2 text-sm text-red-600" />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-2">Message (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-primary focus:border-blue-primary transition-colors outline-none resize-y"
                    placeholder="Briefly describe your situation..."
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-2 text-sm text-red-600" />
                </div>

                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      required
                      className="w-5 h-5 text-blue-primary bg-white border-gray-300 rounded focus:ring-blue-primary"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="consent" className="text-text-secondary">
                      I consent to Nivaran contacting me regarding my insurance claim query. I have read and agree to the Privacy Policy. *
                    </label>
                  </div>
                </div>

                {/* Form-level errors from Formspree */}
                <ValidationError errors={state.errors} className="text-red-600 text-sm" />

                <button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full bg-blue-primary text-white font-semibold py-4 px-6 rounded-xl hover:bg-blue-deep transition-colors duration-300 disabled:opacity-70 flex justify-center items-center"
                >
                  {state.submitting ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    'Submit Your Case'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
