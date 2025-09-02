import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Kalyankari Softnet - Empowering Innovation',
  description: 'Kalyankari Softnet Pvt. Ltd. is a premium website building company dedicated to providing innovative software solutions.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn('!scroll-smooth', inter.variable)}>
      <head>
        <link rel="icon" href="/kalyankari-logo.png" type="image/png" />
      </head>
      <body className={cn('font-sans antialiased min-h-screen bg-background')}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
