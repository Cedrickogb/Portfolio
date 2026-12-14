'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/i18n/LangProvider';
import { demoLyrics } from '../content';
import styles from '../musichopper.module.css';

/* Une carte de paroles synchronisées, comme dans l'app : la ligne en cours
   s'allume, les autres restent estompées. Paroles inventées pour la démo. */

const STEP_MS = 2600;

export default function LyricCard({ title, artist }: { title: string; artist: string }) {
  const { lang } = useLang();
  const [active, setActive] = useState(1);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStill(query.matches);
  }, []);

  useEffect(() => {
    if (still) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % demoLyrics.length), STEP_MS);
    return () => window.clearInterval(timer);
  }, [still]);

  return (
    <div className={styles.lyricCard} aria-hidden="true">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#F5F1EA]">{title}</p>
          <p className="text-xs text-[#A49FB3]">{artist}</p>
        </div>
        <span className={`${styles.mono} rounded-full border border-[#F5F1EA]/15 px-2.5 py-1 text-[0.65rem] text-[#A49FB3]`}>LRC · synced</span>
      </div>
      {demoLyrics.map((l, i) => (
        <div key={l.time} className={styles.lyricLine} data-active={still || i === active}>
          <span className={`${styles.mono} ${styles.lyricStamp}`}>[{l.time}]</span>
          <span>{l.line[lang]}</span>
        </div>
      ))}
      <p className={`${styles.mono} mt-4 text-right text-[0.65rem] text-[#A49FB3]/70`}>Source : Lrclib.net</p>
    </div>
  );
}
