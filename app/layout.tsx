import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ThemeProvider } from "@/components/ThemeProvider";
import { PopupForm } from '@/components/PopupForm';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-body',
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  title: 'ZEROPOWER - Digital Marketing Agency',
  description: 'Performance-driven digital marketing agency specializing in strategy, marketing, and content.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning={true}>
      <body>
        <ThemeProvider
          disableTransitionOnChange
        >
          <Header />
          <main>{children}</main>
          <Footer />
          <PopupForm />
        </ThemeProvider>
      </body>
    </html>
  );
}
