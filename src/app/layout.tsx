import type { Metadata } from 'next';
import { Navbar } from '@/src/components/layout/Navbar';
import { Footer } from '@/src/components/layout/Footer';
import { QueryProvider } from '@/src/components/providers/QueryProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lodging - Discover Extraordinary Stays',
  description:
    'Find and book the perfect hotel for your next adventure. From luxury resorts to budget-friendly options, explore hotels worldwide.',
  keywords: 'hotels, booking, travel, accommodations, resorts',
  authors: [{ name: 'Lodging Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <QueryProvider>
          <Navbar />
          {children}
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}