import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Nivaran',
  description: 'Terms and conditions for Nivaran insurance claim recovery services.',
};

export default function Terms() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-5">
          <h1 className="font-heading text-4xl font-semibold text-text-primary mb-8">
            Terms & Conditions
          </h1>
          <p className="text-text-secondary mb-6">
            Last updated: October 2026 {/* [PLACEHOLDER] Update date */}
          </p>

          <div className="prose prose-lg max-w-none text-text-primary space-y-6">
            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">1. About Nivaran</h2>
              <p className="text-text-secondary leading-relaxed">
                Nivaran is a claim assistance service that helps policyholders recover insurance claims that have been rejected, short-settled, delayed, or left unclaimed. Nivaran is not an insurance company, insurance broker, or law firm. We act as your representative and advocate before insurers and regulatory bodies.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">2. Services</h2>
              <p className="text-text-secondary leading-relaxed">
                Our services include case review, documentation assistance, representation before the insurer&apos;s grievance cell, filing complaints with IRDAI via the Bima Bharosa portal, representation before the Insurance Ombudsman, and guidance for consumer court proceedings where applicable.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">3. Fees</h2>
              <p className="text-text-secondary leading-relaxed">
                <strong>Registration Fee:</strong> A one-time fee of ₹2,499 (all costs are including GST) is charged only after Nivaran reviews and accepts your case. This fee is non-refundable.
              </p>
              <p className="text-text-secondary leading-relaxed mt-3">
                <strong>Success Fee:</strong> A success fee of 10% of the amount recovered (all costs are including GST) is charged only after your claim is successfully settled. If no recovery is made, no success fee is charged.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">4. No Guarantee of Results</h2>
              <p className="text-text-secondary leading-relaxed">
                While we apply our best expertise and effort to every case, the outcome depends on the specific facts, documentation, and applicable laws and regulations. Nivaran does not guarantee that any claim will be recovered or that any specific amount will be obtained.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">5. Client Responsibilities</h2>
              <p className="text-text-secondary leading-relaxed">
                You agree to provide accurate and complete information about your case, share all relevant documents promptly, respond to our communications in a timely manner, and inform us of any changes to your case or contact details.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">6. Withdrawal</h2>
              <p className="text-text-secondary leading-relaxed">
                You may withdraw your case at any time by notifying us in writing. The registration fee is non-refundable upon withdrawal. No success fee is payable if withdrawal occurs before a recovery is made.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">7. Confidentiality</h2>
              <p className="text-text-secondary leading-relaxed">
                We treat all case information as confidential and share it only as necessary for claim pursuit (with insurers, IRDAI, Ombudsman, or courts). Please refer to our Privacy Policy for details on how we handle your data.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">8. Governing Law</h2>
              <p className="text-text-secondary leading-relaxed">
                {/* [PLACEHOLDER] Update jurisdiction based on company registration */}
                These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of the courts in [City], India.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold mt-8 mb-4">9. Contact</h2>
              <p className="text-text-secondary leading-relaxed">
                {/* [PLACEHOLDER] Replace with actual contact details */}
                For questions about these terms, please contact us at connectnivaran@gmail.com or call +91 94225 45006.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
