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

export const metadata: Metadata = {
  title: 'SmileAura Structural Blueprint',
  description:
    'Image-free desktop and mobile structural wireframe rebuilding the SmileAura Dental Clinic landing page layout with enlarged, high-legibility typography.',
  openGraph: {
    title: 'SmileAura Structural Blueprint',
    description:
      'Image-free desktop and mobile structural wireframe rebuilding the SmileAura Dental Clinic landing page layout with enlarged, high-legibility typography.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SmileAura Structural Blueprint',
    description:
      'Image-free desktop and mobile structural wireframe rebuilding the SmileAura Dental Clinic landing page layout with enlarged, high-legibility typography.',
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
        {children}
        <AdPixels />
      </body>
    </html>
  );
}
