import { DM_Serif_Display, Montserrat, Source_Sans_3 } from 'next/font/google';

// Self-hosted by Next (downloaded at build time, no runtime request to Google Fonts).
// Three roles: a high-contrast display serif for names and section titles, a geometric sans for
// uppercase headings, labels and buttons, and a humanist sans for reading text.

// Display serif: hero name, section titles ("Hey, I'm Sunny.", "Experience", ...)
export const display = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

// Geometric sans: uppercase headings, labels, buttons and nav (variable font, weights 500 to 700 used)
export const heading = Montserrat({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

// Body text (variable font, weights 300 to 600 used)
export const sans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});
