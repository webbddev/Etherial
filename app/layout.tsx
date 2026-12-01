import type { Metadata } from 'next';
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Immersive Scroll Experience',
  description:
    'A cinematic web experience featuring scroll-triggered image expansion and dramatic typographic entries.',
  openGraph: {
    title: 'Immersive Scroll Experience',
    description:
      'A cinematic web experience featuring scroll-triggered image expansion and dramatic typographic entries.',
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
      className={`${bricolage.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="bg-[#08080A] font-sans text-[#F5F3EE] antialiased selection:bg-[#D95338] selection:text-white"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
