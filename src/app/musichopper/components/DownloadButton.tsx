'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/i18n/LangProvider';
import { copy, downloadUrl, RELEASE } from '../content';
import styles from '../musichopper.module.css';

/* Le bouton principal : il propose le fichier qui correspond au système du
   visiteur. Rendu serveur (et sans JavaScript) : un lien vers la section
   Téléchargements, qui contient tous les fichiers. */

type Os = 'linux' | 'mac' | 'windows' | 'other';

function detectOs(): Os {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const ua = navigator.userAgent.toLowerCase();
  if (/android|iphone|ipad|ipod/.test(ua)) return 'other';
  const platform = (nav.userAgentData?.platform || navigator.platform || ua).toLowerCase();
  if (platform.includes('mac')) return 'mac';
  if (platform.includes('win')) return 'windows';
  if (platform.includes('linux')) return 'linux';
  return 'other';
}

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function DownloadButton({ withHint = true }: { withHint?: boolean }) {
  const { lang } = useLang();
  const [os, setOs] = useState<Os>('other');
  useEffect(() => setOs(detectOs()), []);

  const t = copy.cta;
  const unit = lang === 'fr' ? 'Mo' : 'MB';
  let href = '#download';
  let label: string = t.other[lang];
  let hint: string | null = null;
  let size: number | null = null;

  if (os === 'linux') {
    href = downloadUrl(RELEASE.files.deb.name);
    label = t.linux[lang];
    hint = t.linuxHint[lang];
    size = RELEASE.files.deb.sizeMb;
  } else if (os === 'mac') {
    href = downloadUrl(RELEASE.files.macArm.name);
    label = t.mac[lang];
    hint = t.macHint[lang];
    size = RELEASE.files.macArm.sizeMb;
  } else if (os === 'windows') {
    const win = RELEASE.files.windows;
    if (win) {
      href = downloadUrl(win.name);
      label = t.windows[lang];
      size = win.sizeMb;
    } else {
      label = t.windowsSoon[lang];
    }
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <a href={href} className={styles.primary}>
        <Arrow />
        {label}
        <span className={`${styles.mono} text-xs font-medium opacity-60`}>
          v{RELEASE.version}
          {size ? ` · ${size} ${unit}` : ''}
        </span>
      </a>
      {withHint && os !== 'other' && (
        <p className="text-sm text-[#A49FB3]">
          {hint ? `${hint} ` : ''}
          <a href="#download" className={`${styles.focusRing} underline decoration-[#A49FB3]/40 underline-offset-4 hover:text-[#F5F1EA]`}>
            {t.allVersions[lang]}
          </a>
        </p>
      )}
    </div>
  );
}
