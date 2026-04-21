import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import CookieBanner from '@/components/CookieBanner';
import StructuredData from '@/components/StructuredData';
import { SITE_URL, SITE_NAME, ADSENSE_PUBLISHER_ID, GOOGLE_VERIFICATION } from '@/lib/config';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: 'Calcul Venit 2026 — Calculator Salariu Net și Brut România',
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Calculator salariu net din brut și brut din net pentru România 2026. Calcul exact: CAS 25%, CASS 10%, impozit pe venit 10%, deducere personală, bonuri de masă 45 RON/zi. Actualizat cu legislația în vigoare.',

  keywords: [
    'calculator salariu net 2026',
    'calculator salariu brut 2026',
    'calcul salariu net din brut romania',
    'salariu net din brut 2026',
    'CAS CASS impozit salariu 2026',
    'salariu minim romania 2026',
    'bonuri de masa 2026 impozitare',
    'calculator salarii romania',
    'deducere personala 2026',
    'cost angajator romania 2026',
    'calcul net brut',
    'impozit pe venit salarii',
    'tichete de masa 2026',
    'contribute sociale 2026',
  ],

  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Calcul Venit 2026 — Brut ↔ Net România',
    description:
      'Calculator gratuit: salariu net din brut și brut din net. CAS 25% · CASS 10% · Impozit 10% · Bonuri de masă 45 RON/zi · Comparator salarii · Legislație actualizată 2026.',
    // OG image generat dinamic via src/app/opengraph-image.tsx
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Calcul Venit 2026',
    description:
      'Calculează salariul net din brut și brut din net. CAS, CASS, impozit, bonuri de masă, comparator. Legislație 2026.',
    // Twitter image generat dinamic via src/app/opengraph-image.tsx
  },

  alternates: {
    canonical: SITE_URL,
    languages: { 'ro-RO': SITE_URL },
  },

  verification: {
    google: GOOGLE_VERIFICATION,
  },

  category: 'finance',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" prefix="og: https://ogp.me/ns#">
      <head>
        <meta name="theme-color" content="#1d4ed8" />
        {/* favicon generat dinamic via src/app/icon.tsx */}
        {/* AdSense — înlocuiește ADSENSE_PUBLISHER_ID în src/lib/config.ts */}
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_PUBLISHER_ID}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body>
        <StructuredData />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
