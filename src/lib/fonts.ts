import localFont from 'next/font/local';

// Bundled with the site so builds and page loads work without Google Fonts access.
// Three roles: a high-contrast display serif for names and section titles, a geometric sans for
// uppercase headings, labels and buttons, and a humanist sans for reading text.

// Display serif: hero name, section titles ("Hey, I'm Sunny.", "Experience", ...)
export const display = localFont({
  src: '../../assets/fonts/DMSerifDisplay-Regular.woff2',
  weight: '400',
  adjustFontFallback: 'Times New Roman',
  variable: '--font-display',
  display: 'swap',
});

// Body text (variable font, weights 300 to 600 used)
export const sans = localFont({
  src: '../../assets/fonts/SourceSans3-Latin.woff2',
  weight: '200 900',
  variable: '--font-sans',
  display: 'swap',
});
