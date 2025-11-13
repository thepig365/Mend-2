import type { Metadata } from 'next';
import { Inter, Merriweather } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/navigation/Navigation';
import Footer from '@/components/navigation/Footer';
import ToastProvider from '@/components/providers/ToastProvider';
import SupabaseAuthListener from '@/components/providers/SupabaseAuthListener';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const merriweather = Merriweather({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-merriweather',
});

export const metadata: Metadata = {
  title: 'Mend - Self Reconciliation Platform',
  description: 'An emotional healing ecosystem that unites AI-guided digital reflection with real-world art therapy and community connection.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${merriweather.variable} font-sans bg-black`}>
        <ToastProvider>
          <SupabaseAuthListener />
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}

