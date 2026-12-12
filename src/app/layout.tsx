import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#1F4E8C',
};

export const metadata: Metadata = {
  title: 'Nivaran — Health Insurance Claim Assistance | Your Claim, Our Support',
  description: 'Nivaran helps individuals navigate health insurance claims in India. Cashless claim assistance, reimbursement claim support, documentation guidance, insurer query follow-up, and claim deduction review. Established 2019.',
  keywords: [
    // Core service keywords
    'health insurance claim assistance',
    'health insurance claim help India',
    'insurance claim support service',
    'health insurance claim process India',
    'health insurance claim guidance',
    'health insurance claim coordination',
    // Cashless claims
    'cashless health insurance claim',
    'cashless claim assistance',
    'cashless hospitalisation claim',
    'cashless claim process India',
    'cashless claim hospital assistance',
    'network hospital cashless claim',
    'cashless claim documentation',
    'cashless claim pre-authorisation help',
    'cashless claim rejected assistance',
    // Reimbursement claims
    'health insurance reimbursement claim',
    'reimbursement claim assistance',
    'reimbursement claim documentation',
    'health insurance reimbursement process',
    'reimbursement claim follow-up India',
    'reimbursement claim India',
    'medical insurance reimbursement',
    // Documentation support
    'health insurance claim documentation',
    'insurance claim document support',
    'medical claim documentation assistance',
    'insurance paperwork help India',
    'hospital discharge summary insurance',
    'insurance claim document checklist',
    // Query and follow-up
    'insurer query response help',
    'insurance claim query assistance',
    'health insurance claim follow-up',
    'insurance company query India',
    'insurer deficiency notice response',
    // Claim deduction and rejection
    'health insurance claim rejected India',
    'health insurance claim deduction assistance',
    'insurance claim deduction review',
    'health claim rejection assistance',
    'health claim deduction help',
    'insurance claim partial settlement',
    // Status and tracking
    'health insurance claim status India',
    'insurance claim tracking India',
    'claim status follow-up',
    // Problem solving
    'health insurance claim problems India',
    'insurance claim issues India',
    'insurance claim dispute India',
    'health insurance complaint India',
    'insurance grievance India',
    // Claim types by insurance
    'health insurance hospitalisation claim',
    'mediclaim assistance India',
    'group health insurance claim help',
    'individual health insurance claim',
    'family floater health insurance claim',
    'senior citizen health insurance claim',
    // Hospital-related
    'hospital insurance claim help',
    'hospital cashless claim assistance',
    'hospital insurance documentation',
    'surgery claim assistance India',
    'critical illness claim help',
    // Specific situations
    'pre-authorisation denied health insurance',
    'cashless claim denied network hospital',
    'health insurance claim settlement guidance',
    'insurance claim coordination service',
    'health insurance claim advisory',
    // General informational
    'how to claim health insurance India',
    'health insurance claim tips India',
    'health insurance claim guide India',
    'health insurance claim process steps',
    'health insurance claim mistakes India',
    'health insurance claim timeframe India',
    // Insurer-related
    'health insurance insurer communication',
    'TPA claim assistance India',
    'third party administrator claim help',
    'health insurance TPA query',
    'insurance TPA documentation India',
    // Location-based
    'health insurance claim help Mumbai',
    'health insurance claim help Delhi',
    'health insurance claim help Bangalore',
    'health insurance claim help Pune',
    'health insurance claim help India',
    // Brand and trust
    'Nivaran health insurance assistance',
    'Nivaran claim support',
    'professional insurance claim service India',
    'trusted health insurance claim help',
    // Policy understanding
    'health insurance policy understanding',
    'health insurance coverage doubts',
    'health insurance exclusion clarification',
    'health policy sub-limits explained',
    'health insurance waiting period',
    // Recovery and resolution
    'health claim deduction recovery guidance',
    'health insurance dispute resolution India',
    'insurance grievance redressal guidance',
    'IRDAI complaint health insurance',
    // Assistance types
    'health insurance claim assistance service India',
    'medical insurance assistance service',
    'patient insurance claim help',
    'insurance navigation service India',
    'claim assistance consultant India',
  ].join(', '),
  openGraph: {
    title: 'Nivaran — Health Insurance Claim Assistance | Your Claim, Our Support',
    description: 'Need help with your health insurance claim? Nivaran assists with cashless claims, reimbursement claims, documentation, insurer queries, and follow-ups. Established 2019.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Nivaran',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nivaran — Health Insurance Claim Assistance',
    description: 'Navigating a health insurance claim in India? Nivaran helps with cashless claims, reimbursement, documentation, and follow-up.',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://nivaran.in',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: 'Nivaran',
              description: 'Health insurance claim assistance service helping individuals navigate cashless and reimbursement claims, documentation, insurer queries, and follow-ups across India.',
              url: 'https://nivaran.in',
              logo: 'https://nivaran.in/images/logo.png',
              foundingDate: '2019',
              founder: {
                '@type': 'Person',
                name: 'Parag Rajesh Chandan',
              },
              areaServed: {
                '@type': 'Country',
                name: 'India',
              },
              serviceType: 'Health Insurance Claim Assistance',
              sameAs: [
                'https://www.facebook.com/nivaran.official.in',
                'https://www.instagram.com/nivaran.official',
              ],
            }),
          }}
        />
      </head>
      <body className="bg-white text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
