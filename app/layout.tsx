import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from '@/components/providers/CartProvider';
import FloatingButtons from '@/components/FloatingButtons';
import ScrollToTop from '@/components/ScrollToTop';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Redrose Organics — Premium Vermicompost & Organic Soil Inputs | Sri Lanka',
  description:
    'Buy premium vermicompost, worm castings, and organic soil inputs from Redrose Organics. Trusted by 2,400+ farmers across Sri Lanka. 100% certified organic, island-wide delivery.',
  keywords: [
    'vermicompost Sri Lanka',
    'worm castings',
    'organic fertilizer',
    'organic farming',
    'soil conditioner',
    'Redrose Organics',
  ],
  authors: [{ name: 'Redrose Organics' }],
  openGraph: {
    title: 'Redrose Organics — Premium Vermicompost & Organic Soil',
    description:
      'Sri Lanka\'s trusted source for vermicompost, worm castings, and organic soil inputs. Join 2,400+ farmers growing sustainably.',
    type: 'website',
    locale: 'en_LK',
    siteName: 'Redrose Organics',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Redrose Organics — Organic Soil Inputs, Sri Lanka',
    description:
      'Premium vermicompost and worm castings. Trusted by thousands of Sri Lankan farmers.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        <CartProvider>
          {children}
          <Toaster position="top-right" />
          <ScrollToTop />
          <FloatingButtons />
        </CartProvider>
      </body>
    </html>
  );
}
