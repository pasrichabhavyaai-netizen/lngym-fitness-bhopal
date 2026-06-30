import type { Metadata, Viewport } from 'next';
import { displayFont, impactFont, bodyFont } from './fonts';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { Grain } from '@/components/layout/Grain';
import { PageTransition } from '@/components/layout/PageTransition';
import { localBusinessJsonLd } from '@/lib/seo';
import site from '@/content/site.json';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://lngymfitness.in'),
  title: {
    default: 'LN Gym & Fitness Center · Saket Nagar, Bhopal',
    template: '%s · LN Gym & Fitness Center',
  },
  description:
    'Programmed strength, conditioning, and Hyrox-prep coaching in Saket Nagar, Bhopal. Rated 4.2 by 58 members. Book a free trial.',
  keywords: [
    'gym in Bhopal',
    'fitness center Bhopal',
    'Saket Nagar gym',
    'strength training Bhopal',
    'personal trainer Bhopal',
    'LN Gym',
  ],
  authors: [{ name: site.brand.name }],
  openGraph: {
    title: 'LN Gym & Fitness Center · Saket Nagar, Bhopal',
    description:
      'A training room in Saket Nagar. Programmed strength, programmed conditioning, coaches who watch every rep.',
    url: 'https://lngymfitness.in',
    siteName: site.brand.name,
    locale: 'en_IN',
    type: 'website',
    images: [{ url: site.imagery.hero, width: 1200, height: 630, alt: site.brand.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LN Gym & Fitness Center · Bhopal',
    description:
      'Programmed strength and conditioning in Saket Nagar, Bhopal. Rated 4.2 / 58 reviews.',
    images: [site.imagery.hero],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${impactFont.variable} ${bodyFont.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
      </head>
      <body className="bg-obsidian text-ivory antialiased">
        <SmoothScrollProvider>
          <CustomCursor />
          <Grain />
          <Navigation />
          <PageTransition>
            <main id="main">{children}</main>
          </PageTransition>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
