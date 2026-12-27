import type { Metadata } from 'next';
import { Lora, Plus_Jakarta_Sans, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { AdPixels } from '@/components/AdPixels';

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
  fallback: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
  fallback: ['Tahoma', 'Arial', 'sans-serif'],
});

const SITE_TITLE = 'SmileAura Dental Clinic – Cosmetic & Family Dentistry';
const SITE_DESCRIPTION =
  'Book cosmetic dentistry, teeth whitening, clear aligners, veneers, and dental implants with SmileAura Dental Clinic. Bilingual EN/AR care & instant WhatsApp booking.';
const appUrl = process.env.APP_URL?.trim();

export const metadata: Metadata = {
  ...(appUrl ? { metadataBase: new URL(appUrl), alternates: { canonical: '/' } } : {}),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'SmileAura Dental Clinic',
    'dental clinic',
    'cosmetic dentistry',
    'teeth whitening',
    'dental implants',
    'orthodontics',
    'clear aligners',
    'عيادة أسنان',
    'تجميل الأسنان',
    'تبييض الأسنان',
    'زراعة الأسنان',
    'تقويم الأسنان',
  ],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: 'SmileAura Dental Clinic',
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ar_AR'],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const clinicJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  name: 'SmileAura Dental Clinic',
  description: SITE_DESCRIPTION,
  telephone: '+213674361675',
  ...(appUrl ? { url: appUrl } : {}),
  medicalSpecialty: ['CosmeticDentistry', 'Orthodontics', 'Dentistry'],
  availableLanguage: ['English', 'Arabic'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '09:00',
      closes: '20:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    bestRating: '5',
    reviewCount: '25000',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${plusJakartaSans.variable} ${ibmPlexArabic.variable}`}
    >
      <body
        className="font-sans bg-white text-[#0E253F] antialiased selection:bg-[#0E253F] selection:text-white"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(clinicJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        {children}
        <AdPixels />
      </body>
    </html>
  );
}
