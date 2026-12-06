import type { NextConfig } from 'next';

// Enforce document-level CSP directives while retaining the prerendered Next.js runtime.
// form-action allows the contact form's no-JavaScript POST to Web3Forms and its redirect to their success page.
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: "base-uri 'none'; frame-ancestors 'none'; object-src 'none'; form-action 'self' https://api.web3forms.com https://web3forms.com",
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // AVIF where the browser supports it (smallest), WebP otherwise
    formats: ['image/avif', 'image/webp'],
    // The portrait rarely changes: keep optimized copies cached for 31 days
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
