import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Big_Shoulders_Display, Inter, JetBrains_Mono } from 'next/font/google';
import { getLang } from '@/i18n/server';
import { copy } from './content';

/* Landing de MusicHopper.
   Hors du groupe (site) : elle n'a ni la Navbar ni le thème du portfolio, et
   garde sa propre identité. Servie sur /musichopper, et sur sa propre adresse
   (musichopper-….vercel.app ou musichopper.<domaine>) grâce à src/middleware.ts. */

const display = Big_Shoulders_Display({ subsets: ['latin'], weight: ['700', '800', '900'], variable: '--mh-display', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--mh-body', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--mh-mono', display: 'swap' });

export function generateMetadata(): Metadata {
  const lang = getLang();
  const title = copy.meta.title[lang];
  const description = copy.meta.description[lang];
  return {
    /* `absolute` : la landing a sa propre identité (et son propre domaine),
       elle ne reprend pas le gabarit « … | Cédrick OGOUBIYI » du portfolio. */
    title: { absolute: title },
    description,
    icons: { icon: '/musichopper/icon.png', apple: '/musichopper/icon.png' },
    openGraph: {
      title,
      description,
      images: [{ url: '/musichopper/fullscreen-queue-1280.webp', width: 1280, height: 800 }],
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/musichopper/fullscreen-queue-1280.webp'] },
  };
}

export default function MusicHopperLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${display.variable} ${body.variable} ${mono.variable} min-h-screen bg-[#0C0A12] font-[family-name:var(--mh-body)] text-[#F5F1EA] antialiased`}>
      {children}
    </div>
  );
}
