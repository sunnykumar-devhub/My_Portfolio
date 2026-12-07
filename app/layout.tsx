import type { Metadata, Viewport } from 'next';
import React, { ViewTransition } from 'react';
import { display, heading, sans } from '../src/lib/fonts';
import { SITE_URL } from '../src/config/site';
import { SITE_NAME, TWITTER_HANDLE } from '../src/lib/seo';
import { siteJsonLd } from '../src/lib/structuredData';
import { colors } from '../src/theme';
import { profile } from '../src/data/profile';
import Header from '../src/Components/Layout/Header';
import Footer from '../src/Components/Layout/Footer';
import BackToTop from '../src/Components/Layout/BackToTop';
import RevealObserver from '../src/Components/Layout/RevealObserver';
import JsonLd from '../src/Components/Common/JsonLd';
import './globals.css';

const SITE_TITLE = 'Sunny Kumar | Front End Software Engineer (React, Next.js, TypeScript)';
const SITE_DESCRIPTION =
  `Sunny Kumar is a front end software engineer in ${profile.city}, ${profile.country}, building React and Next.js apps for student registration, campaign management, and online learning.`;
const SHARE_TITLE = 'Sunny Kumar | Front End Software Engineer';

// Defaults for every page (the home page uses them as-is). Other routes override title, description, canonical,
// Open Graph and Twitter through pageMetadata() in src/lib/seo.ts. The share image itself comes from
// app/opengraph-image.tsx and app/twitter-image.tsx, and the favicons from app/icon.png and app/apple-icon.png.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  category: 'technology',
  keywords: ['Sunny Kumar', 'Front End Software Engineer', 'React Developer', 'Next.js Developer', 'TypeScript', 'Redux Toolkit', profile.city, profile.country],
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  // Stop iOS from turning numbers and addresses in the text into links
  formatDetection: { telephone: false, address: false },
  openGraph: {
    type: 'profile',
    firstName: 'Sunny',
    lastName: 'Kumar',
    username: 'sunnykumar-devhub',
    siteName: SITE_NAME,
    locale: 'en_IN',
    url: '/',
    title: SHARE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title: SHARE_TITLE,
    description: SITE_DESCRIPTION,
  },
  // Search Console ownership check: set GOOGLE_SITE_VERIFICATION in Vercel to the token Google gives you
  ...(process.env.GOOGLE_SITE_VERIFICATION && { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }),
};

export const viewport: Viewport = {
  themeColor: colors.bg,
  colorScheme: 'dark',
};

const RootLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${heading.variable} ${display.variable}`}>
      <body>
        <JsonLd data={siteJsonLd} />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <main id="main-content" tabIndex={-1} style={{ flexGrow: 1, outline: 'none' }}>
            {/* Route changes run as transitions, so this animates each page in (see .page in globals.css) */}
            <ViewTransition default="page">{children}</ViewTransition>
          </main>
          <Footer />
        </div>
        <BackToTop />
        <RevealObserver />
      </body>
    </html>
  );
};

export default RootLayout;
