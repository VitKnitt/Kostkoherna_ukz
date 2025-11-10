import './globals.css';
import { Geist, Geist_Mono } from 'next/font/google';
import AuthMeWrapper from './users/authMe/AuthMeWrapper';
import CookiePolicy from '../features/CookiePolicy';
import Footer from './Footer';
import Header from './Header';
import type { JSX } from 'react';
import { Providers } from '../redux/providers';
import Script from 'next/script';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata = {
  title: 'Kostkoherna – LEGO® herna a výstava v Příboře',
  description:
    'Přijď si pohrát do Kostkoherny! Čeká tě herna plná LEGO® kostek, modelů a výstava jedinečných staveb pro děti i dospělé.',
  keywords: [
    'LEGO',
    'herna',
    'kostky',
    'LEGO výstava',
    'dětská herna',
    'Kostkoherna',
    'Příbor',
    'volný čas',
    'rodinná zábava',
    'stavění z lega',
  ],
  authors: [{ name: 'Kostkoherna', url: 'https://www.kostkoherna.cz' }],
  openGraph: {
    title: 'Kostkoherna – LEGO® herna a výstava v Příboře',
    description:
      'Zažij svět plný kostek! Stavěj, objevuj a obdivuj modely v Kostkoherně – herně a LEGO® výstavě v Příboře.',
    url: 'https://www.kostkoherna.cz',
    siteName: 'Kostkoherna',
    images: [
      {
        url: '../assets/icons/logo.png',
        width: 1200,
        height: 630,
        alt: 'Kostkoherna – LEGO® herna a výstava',
      },
    ],
    locale: 'cs_CZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kostkoherna – LEGO® herna a výstava v Příboře',
    description:
      'Hraj si, stavěj a obdivuj LEGO® modely v Kostkoherně! Místo, kde se zabaví děti i dospělí.',
    images: ['../assets/icons/logo.png'],
    creator: '@kostkoherna',
  },
};

const GA_TRACKING_ID = 'G-G6YNNQ9172'; //predat do .env

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <Script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}');
          `}
        </Script>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>
          <CookiePolicy />
          <AuthMeWrapper />
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
