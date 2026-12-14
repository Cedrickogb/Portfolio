import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { PROFILE } from '@/data/constants';

/* Carte de partage du site (LinkedIn, Slack, WhatsApp, résultats enrichis),
   servie sur /og.png et générée une fois au build, aux couleurs du site —
   aucune image binaire à maintenir.

   Route classique plutôt que la convention `opengraph-image` : celle-ci reçoit
   une URL suffixée d'un hash qu'on ne peut pas référencer, et Next la perd dès
   qu'une page enfant déclare son propre `openGraph`. Une URL fixe se pose
   explicitement partout (voir `OG_IMAGE` dans data/seo.ts). */

export const dynamic = 'force-static';

const size = { width: 1200, height: 630 };

const font = (file: string) => readFile(join(process.cwd(), 'node_modules/@fontsource', file));

export async function GET() {
  const [display, mono] = await Promise.all([
    font('press-start-2p/files/press-start-2p-latin-400-normal.woff'),
    font('vt323/files/vt323-latin-400-normal.woff'),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 90px',
          background: '#111814',
          backgroundImage:
            'linear-gradient(to bottom, #76C82912 2px, transparent 2px), linear-gradient(to right, #76C82912 2px, transparent 2px)',
          backgroundSize: '48px 48px',
          border: '12px solid #2d4a3e',
        }}
      >
        <div style={{ display: 'flex', fontFamily: 'VT323', fontSize: 40, color: '#9ca3af' }}>
          {"Hello, I'm"}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 28,
            fontFamily: 'Press Start 2P',
            fontSize: 64,
            lineHeight: 1.25,
            color: '#76C829',
            textShadow: '6px 6px 0 #000',
          }}
        >
          {PROFILE.name}
        </div>
        <div style={{ display: 'flex', marginTop: 40, fontFamily: 'VT323', fontSize: 56, color: '#f3f4f6' }}>
          {`${PROFILE.role.en} · ${PROFILE.location}`}
        </div>
        <div style={{ display: 'flex', marginTop: 18, fontFamily: 'VT323', fontSize: 40, color: '#9ca3af' }}>
          React · Next.js · Vue · TypeScript
        </div>
        <div
          style={{
            position: 'absolute',
            right: 60,
            bottom: 50,
            display: 'flex',
            fontFamily: 'Press Start 2P',
            fontSize: 26,
            color: '#76C829',
          }}
        >
          Uppercase<span style={{ color: '#fff' }}>+</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Press Start 2P', data: display, weight: 400, style: 'normal' },
        { name: 'VT323', data: mono, weight: 400, style: 'normal' },
      ],
    },
  );
}
