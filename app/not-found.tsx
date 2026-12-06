import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import Icon from '../src/Components/Common/Icon';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page is unavailable. Return to the portfolio or browse Sunny Kumar’s selected work.',
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: true },
  // Don't inherit the home page's canonical: a missing page isn't a copy of the home page
  alternates: { canonical: null },
};

const NotFound: React.FC = () => {
  return (
    <section className="sky" style={{ minHeight: '100svh', display: 'grid', placeItems: 'center', color: '#ffffff' }}>
      <div className="container" style={{ maxWidth: 640, padding: '120px 24px', textAlign: 'center' }}>
        <p className="label" style={{ color: '#ffffff', marginBottom: 16 }}>
          Error 404
        </p>
        <h1 className="serif" style={{ fontSize: 'clamp(2.5rem, 7vw, 4rem)', lineHeight: 1.1, marginBottom: 20 }}>
          This page doesn&apos;t exist.
        </h1>
        <p style={{ fontSize: '1.15rem', fontWeight: 300, marginBottom: 40 }}>
          The link may be broken, or the page may have moved.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
          <Link prefetch={false} href="/" className="btn btn-light btn-lg">
            <Icon name="arrowLeft" />
            Back to home
          </Link>
          <Link prefetch={false} href="/#work" className="btn btn-light btn-lg">
            See my work
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
