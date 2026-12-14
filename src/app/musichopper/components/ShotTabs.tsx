'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useLang } from '@/i18n/LangProvider';
import { copy } from '../content';
import styles from '../musichopper.module.css';

/* La grande capture du hero, avec des onglets pour changer de vue. */
export default function ShotTabs() {
  const { lang } = useLang();
  const tabs = copy.hero.tabs;
  const [current, setCurrent] = useState<string>(tabs[0].id);

  return (
    <div>
      <div className={styles.window}>
        {tabs.map((tab, i) => (
          <Image
            key={tab.id}
            src={`/musichopper/${tab.id}.webp`}
            alt={tab.alt[lang]}
            width={2560}
            height={1600}
            sizes="(min-width: 1280px) 1216px, 100vw"
            priority={i === 0}
            className={`${styles.shot} h-auto w-full ${i === 0 ? 'relative' : 'absolute inset-0'}`}
            style={{ opacity: current === tab.id ? 1 : 0 }}
            aria-hidden={current !== tab.id}
          />
        ))}
      </div>
      <div role="tablist" aria-label="MusicHopper" className="mt-5 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={current === tab.id}
            onClick={() => setCurrent(tab.id)}
            className={`${styles.tab} ${styles.mono}`}
          >
            {tab.label[lang]}
          </button>
        ))}
      </div>
    </div>
  );
}
