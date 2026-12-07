import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { colors } from '../src/theme';
import { SITE_URL } from '../src/config/site';
import { profile } from '../src/data/profile';
import { SHARE_IMAGE_ALT } from '../src/lib/seo';

// Social preview card for links shared on LinkedIn, X, Slack, etc. Generated at build time, so it always
// matches the site's hero: night-sky gradient, serif name, round portrait. Fonts are in assets/fonts
// (SIL Open Font License): DM Serif Display for the name, Geist for the rest.
export const alt = SHARE_IMAGE_ALT;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const [serif, regular, semibold, photo] = await Promise.all([
    readFile(join(process.cwd(), 'assets/fonts/DMSerifDisplay-Regular.ttf')),
    readFile(join(process.cwd(), 'assets/fonts/Geist-Regular.woff')),
    readFile(join(process.cwd(), 'assets/fonts/Geist-SemiBold.woff')),
    readFile(join(process.cwd(), 'public/sunny.jpg'), 'base64'),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: '0 80px',
          backgroundImage: `linear-gradient(to top right, ${colors.skyStart} 0%, ${colors.skyMid} 55%, ${colors.skyEnd} 100%)`,
          color: '#ffffff',
          fontFamily: 'Geist',
        }}
      >
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', paddingRight: 56 }}>
          <div style={{ display: 'flex', fontFamily: 'DM Serif Display', fontSize: 100, lineHeight: 1.05, whiteSpace: 'nowrap' }}>{profile.name}</div>
          <div style={{ display: 'flex', marginTop: 24, fontSize: 23, fontWeight: 600, letterSpacing: '0.06em', flexDirection: 'column', gap: 8 }}>
            <span>Front End Software Engineer</span>
            <span style={{ fontSize: 18, opacity: 0.85 }}>{profile.company}</span>
          </div>
          <div style={{ display: 'flex', width: 100, height: 3, marginTop: 32, backgroundColor: colors.accent }} />
          <div style={{ display: 'flex', marginTop: 32, fontSize: 30, lineHeight: 1.45 }}>{profile.intro}</div>
          <div style={{ display: 'flex', marginTop: 32, fontSize: 24, opacity: 0.9 }}>{`${new URL(SITE_URL).host} · ${profile.city}, ${profile.country}`}</div>
        </div>
        <img
          src={`data:image/jpeg;base64,${photo}`}
          alt=""
          width={300}
          height={300}
          style={{ objectFit: 'cover', objectPosition: '50% 25%', borderRadius: 150, border: '4px solid rgba(255, 255, 255, 0.85)' }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'DM Serif Display', data: serif, style: 'normal', weight: 400 },
        { name: 'Geist', data: regular, style: 'normal', weight: 400 },
        { name: 'Geist', data: semibold, style: 'normal', weight: 600 },
      ],
    }
  );
}
