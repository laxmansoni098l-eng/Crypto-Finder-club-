import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import CryptoBackground from '@/components/layout/crypto-background';
import { BookIntro } from '@/components/layout/book-intro';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Crypto Finder Club',
  description: 'Your premier partner in navigating the crypto landscape.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          inter.className,
          'flex min-h-screen flex-col bg-transparent'
        )}
      >
        <BookIntro />
        <CryptoBackground />
        <div className="main-content flex flex-1 flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
