import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import About from '@/components/About';
import Services from '@/components/Services';
import OurProcess from '@/components/OurProcess';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import FAQAccordion from '@/components/FAQAccordion';
import CTABand from '@/components/CTABand';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Trust Strip */}
        <TrustStrip />

        {/* 3. About Nivaran */}
        <About />

        {/* 4. Our Services */}
        <Services />

        {/* 5. Our Process — interactive 6-step flowchart */}
        <OurProcess />

        {/* 6. Testimonials */}
        <TestimonialCarousel />

        {/* 7. FAQ */}
        <FAQAccordion />

        {/* 8. CTA Band */}
        <CTABand />

        {/* 9. Contact Form */}
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating CTA */}
      <FloatingCTA />
    </>
  );
}
