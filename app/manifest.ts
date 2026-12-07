import type { MetadataRoute } from 'next';
import { colors } from '../src/theme';

// Web app manifest: name, colours and icons used when the site is added to a phone's home screen
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Sunny Kumar | Front End Software Engineer',
    short_name: 'Sunny Kumar',
    description: 'Portfolio of Sunny Kumar, front end software engineer building React, Next.js and TypeScript web apps.',
    lang: 'en',
    start_url: '/',
    display: 'standalone',
    background_color: colors.bg,
    theme_color: colors.bg,
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
