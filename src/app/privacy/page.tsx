import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy — Nivaran',
  description: 'Privacy policy for Nivaran insurance claim recovery services.',
};

export default function PrivacyPolicy() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-5">
          <h1 className="font-heading text-4xl font-semibold text-text-primary mb-8">
            Privacy Policy
          </h1>
          <p className="text-text-secondary mb-6">
            Last updated: October 2026 {/* [PLACEHOLDER] Update date */}
          </p>

          <div className="prose prose-lg max-w-none text-text-primary space-y-6">
            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">1. Information We Collect</h2>
              <p className="text-text-secondary leading-relaxed">
                When you use our services or contact us, we may collect personal information including your name, phone number, email address, city/state, insurance policy details, claim-related documents, and any other information you provide to us for the purpose of case assessment and claim recovery.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">2. How We Use Your Information</h2>
              <p className="text-text-secondary leading-relaxed">
                We use your information to assess your insurance claim, represent you before insurers and regulatory bodies (IRDAI, Insurance Ombudsman, consumer courts), communicate with you about your case, and improve our services. We do not sell your personal data to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">3. Data Protection</h2>
              <p className="text-text-secondary leading-relaxed">
                We take reasonable measures to protect your personal information using industry-standard security practices. Your documents and case details are stored securely and accessible only to authorised team members working on your case.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">4. Sharing of Information</h2>
              <p className="text-text-secondary leading-relaxed">
                We may share your information with insurance companies, IRDAI, the Insurance Ombudsman, or consumer courts solely for the purpose of pursuing your claim. We will always inform you before sharing any information with third parties related to your case.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">5. Your Rights</h2>
              <p className="text-text-secondary leading-relaxed">
                You have the right to access, correct, or delete your personal information. You may also withdraw your consent at any time by contacting us. Please note that withdrawing consent may affect our ability to process your claim.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">6. Cookies</h2>
              <p className="text-text-secondary leading-relaxed">
                Our website may use essential cookies for functionality purposes. We do not use tracking cookies for advertising. Analytics cookies, if used, are anonymised and help us improve the website experience.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">7. Contact Us</h2>
              <p className="text-text-secondary leading-relaxed">
                {/* [PLACEHOLDER] Replace with actual contact details */}
                If you have questions about this Privacy Policy, please contact us at connectnivaran@gmail.com or call us at +91 94225 45006.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
