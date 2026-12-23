import type { Metadata } from 'next';
import { Calistoga, Poppins } from 'next/font/google';
import './globals.css';

const calistoga = Calistoga({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-calistoga',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bramble & Crumb — Neighborhood Bakery & Cafe',
  description:
    'Naturally leavened sourdough, laminated morning pastries, celebration cakes, and espresso baked fresh every day in Portland.',
  openGraph: {
    title: 'Bramble & Crumb — Neighborhood Bakery & Cafe',
    description:
      'Naturally leavened sourdough, laminated morning pastries, celebration cakes, and espresso baked fresh every day in Portland.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bramble & Crumb — Neighborhood Bakery & Cafe',
    description:
      'Naturally leavened sourdough, laminated morning pastries, celebration cakes, and espresso baked fresh every day in Portland.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${calistoga.variable} ${poppins.variable}`}>
      <body className="bg-white text-navy font-sans antialiased selection:bg-butter selection:text-navy overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
