# Nivaran — Insurance Claim Recovery Platform

> **"Nivaran, You Claim Our Support."**

A production-grade, responsive, accessible website built for **Nivaran**, an Indian insurance claim-recovery assistance service.

---

## 🚀 Quick Start & Test Link

The development server is running locally:
- **Local Test Link:** [http://localhost:3000](http://localhost:3000)
- **Founders Page:** [http://localhost:3000/founders](http://localhost:3000/founders)
- **Blog Section:** [http://localhost:3000/blog](http://localhost:3000/blog)
- **Sample Article:** [http://localhost:3000/blog/health-insurance-claim-rejected](http://localhost:3000/blog/health-insurance-claim-rejected)
- **Privacy Policy:** [http://localhost:3000/privacy](http://localhost:3000/privacy)
- **Terms & Conditions:** [http://localhost:3000/terms](http://localhost:3000/terms)

To run manually:
```bash
# Start development server
npm run dev

# Build for production (Static Export)
npm run build
```

---

## 🎨 Design System & Color Palette
- **50% White / Off-white:** Backgrounds, cards, clean whitespace (`#FFFFFF`, `#F7F9FB`).
- **30% Blue (Logo & Brand):** Primary CTA buttons, headlines, accents, footer (`#1F4E8C`, `#14375F`, `#E8F0FA`).
- **20% Muted Olive Green:** Trust highlights, step timeline markers, success states, badges (`#7A8450`, `#EEF0E3`, `#4F5733`).
- **Typography:** Fraunces (humanist serif) for headlines paired with Inter for clean body text.

---

## 📁 Key File Locations & Customization Guide

### 1. Where to Edit Copy & Content
- **Home Page Sections:**
  - Hero & Trust Strip: `src/components/Hero.tsx`, `src/components/TrustStrip.tsx`
  - About & Our Aim: `src/components/About.tsx`
  - Focus / Services: `src/components/Services.tsx`
  - 5-Step Process Timeline: `src/components/StepTimeline.tsx`
  - Pricing & Interactive Calculator: `src/components/FeeCalculator.tsx`
  - Working Method & Representation Channels: `src/components/HowWeWork.tsx`
  - Why Nivaran: `src/components/WhyNivaran.tsx`
  - Testimonials Carousel: `src/components/TestimonialCarousel.tsx`
  - FAQ Accordion: `src/components/FAQAccordion.tsx`
  - Contact Form & Details: `src/components/ContactForm.tsx`
  - Floating Multi-Action CTA: `src/components/FloatingCTA.tsx`

### 2. How to Edit Founders
- Edit `src/app/founders/page.tsx` — replace the placeholder names, bios, roles, and LinkedIn links in the founder data array.

### 3. How to Add or Edit Blog Posts
- Blog articles are defined in `src/lib/blog.ts` in the `BLOG_POSTS` list.
- Simply add a new item with `title`, `slug`, `category`, `description`, `keywords`, and `content`. Static pages and sitemap will generate automatically during build.

### 4. Where to Plug in the Contact Form CRM / Endpoint
- Open `src/components/ContactForm.tsx`
- Locate lines 40–46 where the placeholder submission endpoint is documented:
  ```ts
  // [PLACEHOLDER] Replace with actual CRM / email endpoint
  await fetch('https://api.nivaran.in/contact', {
    method: 'POST',
    body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json' }
  });
  ```
