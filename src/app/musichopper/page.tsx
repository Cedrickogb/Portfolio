import Image from 'next/image';
import type { ReactNode } from 'react';
import { getLang } from '@/i18n/server';
import { copy, downloadUrl, heroBand, MAC_COMMAND, RELEASE, RELEASE_URL, RELEASES_URL, REPO_URL, tickerWords } from './content';
import ShotTabs from './components/ShotTabs';
import LyricCard from './components/LyricCard';
import CrossfadeBars from './components/CrossfadeBars';
import DownloadButton from './components/DownloadButton';
import CopyCommand from './components/CopyCommand';
import LangSwitch from './components/LangSwitch';
import styles from './musichopper.module.css';

/* Landing de MusicHopper. Tout le texte vient de content.ts.
   Déroulé : bandeau de version · titre géant et bandeau « paroles » · captures
   à onglets · bande des formats · fonctions (section claire) · paroles ·
   fondu enchaîné · caractéristiques · téléchargements · appel final. */

const PORTFOLIO_URL = process.env.NEXT_PUBLIC_PORTFOLIO_URL ?? '/';

const icon = (d: ReactNode) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const ICONS: Record<string, ReactNode> = {
  lyrics: icon(<><path d="M4 6h10M4 11h16M4 16h8" /><circle cx="18" cy="17" r="2" /></>),
  folder: icon(<><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M12 11v4m-2-2h4" /></>),
  queue: icon(<><path d="M4 6h12M4 11h12M4 16h7" /><path d="m15 15 4 2.5-4 2.5z" /></>),
  resume: icon(<><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v4h4" /><path d="m10 9 5 3-5 3z" /></>),
  keys: icon(<><rect x="3" y="6" width="18" height="12" rx="2" /><path d="m8 10 3 2-3 2zM13 10v4M16 10v4" /></>),
  palette: icon(<><path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.6 0-1.3-1-1.6-1-2.6 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4-4-7.2-9-7.2z" /><circle cx="7.5" cy="11" r="1" /><circle cx="11" cy="7.5" r="1" /><circle cx="15.5" cy="8.5" r="1" /></>),
};

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.75.4-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

function FileRow({ file, label, unit }: { file: { name: string; sizeMb: number }; label: string; unit: string }) {
  const ext = file.name.slice(file.name.lastIndexOf('.'));
  return (
    <a href={downloadUrl(file.name)} className={styles.fileRow}>
      <span className="min-w-0">
        <span className="block font-medium text-[#F5F1EA]">{label}</span>
        <span className={`${styles.mono} block truncate text-xs text-[#A49FB3]`}>{file.name}</span>
      </span>
      <span className={`${styles.mono} shrink-0 text-right text-xs text-[#A49FB3]`}>
        <span className="block text-[#FF8A1F]">{ext}</span>
        {file.sizeMb} {unit}
      </span>
    </a>
  );
}

export default function MusicHopperPage() {
  const lang = getLang();
  const unit = lang === 'fr' ? 'Mo' : 'MB';
  const t = copy;
  const f = RELEASE.files;
  const band = heroBand[lang];

  // Le bandeau défile en boucle : son contenu est répété deux fois
  const bandRun = [...band, ...band].map((word, i) => (
    <span key={i} className={`${styles.bandItem} ${styles.display}`}>
      <span className={styles.bandStamp}>[00:{String(12 + (i % band.length) * 7).padStart(2, '0')}.{i % 2 ? '40' : '00'}]</span>
      {word}
      <span className={styles.bandDot} />
    </span>
  ));
  const tickerRun = [...tickerWords, ...tickerWords].map((word, i) => (
    <span key={i} className={`${styles.tickerItem} ${styles.display}`}>
      {word}
      <span className={styles.tickerStar}>✦</span>
    </span>
  ));

  return (
    <div className={styles.page} id="top">
      {/* ── Bandeau de version ── */}
      {/* <a href={RELEASE_URL} className={`${styles.focusRing} block bg-[#B9A8FF] text-[#120F18]`}>
        <p className={`${styles.mono} mx-auto flex max-w-7xl items-center justify-center gap-3 px-5 py-2 text-center text-[0.72rem]`}>
          <span className="truncate">{t.ribbon.text[lang]}</span>
          <span className="hidden shrink-0 font-semibold underline underline-offset-2 sm:inline">{t.ribbon.link[lang]} →</span>
        </p>
      </a> */}

      {/* ── Navigation ── */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" className={`${styles.focusRing} flex items-center gap-3 rounded-lg`}>
          <Image src="/musichopper/icon.png" alt="" width={34} height={34} priority />
          <span className="text-lg font-semibold tracking-tight">MusicHopper</span>
        </a>
        <nav className="flex items-center gap-1 text-sm sm:gap-2" aria-label="MusicHopper">
          {(['features', 'lyrics', 'download'] as const).map((id) => (
            <a key={id} href={`#${id}`} className={`${styles.focusRing} hidden rounded-full px-3 py-1.5 text-[#F5F1EA]/70 hover:text-[#F5F1EA] md:inline`}>
              {t.nav[id][lang]}
            </a>
          ))}
          {/* <a href={REPO_URL} className={`${styles.focusRing} rounded-full p-2 text-[#F5F1EA]/70 hover:text-[#F5F1EA]`} aria-label="GitHub">
            <GitHubIcon />
          </a> */}
          <LangSwitch />
        </nav>
      </header>

      <main>
        {/* ── Hero ── */}
        <section className="pt-6 sm:pt-10">
          <h1 className="sr-only">{t.hero.h1[lang]}</h1>
          <div aria-hidden="true">
            <p className={`${styles.display} ${styles.heroTitle} mx-auto max-w-7xl px-5 sm:px-8`}>{t.hero.line1[lang]}</p>
            <div className={`${styles.band} mt-3 py-2 sm:mt-5`}>
              <div className={styles.marquee} style={{ ['--speed' as string]: '38s' }}>{bandRun}</div>
            </div>
          </div>

          <div className="mx-auto mt-12 grid max-w-7xl items-end gap-8 px-5 sm:px-8 lg:mt-16 lg:grid-cols-[1fr_auto]">
            <p className="max-w-xl text-lg leading-relaxed text-[#F5F1EA]/80">{t.hero.lead[lang]}</p>
            <div className="flex flex-wrap items-start gap-3">
              <DownloadButton />
              {/* <a href={REPO_URL} className={styles.ghost}>
                <GitHubIcon />
                {t.hero.github[lang]}
              </a> */}
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
            <ShotTabs />
          </div>
        </section>

        {/* ── Bande des formats ── */}
        <div className={`${styles.ticker} mt-24`} aria-hidden="true">
          <div className={styles.marquee} style={{ ['--speed' as string]: '55s' }}>{tickerRun}</div>
        </div>

        {/* ── Fonctions : section claire ── */}
        <section id="features" className={`${styles.light} scroll-mt-4 py-24 lg:py-32`}>
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className={styles.eyebrow}>{t.features.eyebrow[lang]}</p>
            <h2 className={`${styles.display} mt-4 max-w-3xl text-[clamp(2.8rem,6.5vw,5.5rem)]`}>{t.features.title[lang]}</h2>
            <div className={`${styles.grid} mt-14 sm:grid-cols-2 lg:grid-cols-3`}>
              {t.features.items.map((item, i) => (
                <div key={item.icon} className={`${styles.cell} ${i === 0 ? styles.cellHot : ''}`}>
                  <span className={styles.cellIcon}>{ICONS[item.icon]}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{item.title[lang]}</h3>
                    <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? 'text-[#F5F1EA]/70' : 'text-[#120F18]/65'}`}>{item.text[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Paroles ── */}
        <section id="lyrics" className="mx-auto max-w-7xl scroll-mt-4 px-5 py-24 sm:px-8 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className={styles.eyebrow}>{t.lyrics.eyebrow[lang]}</p>
              <h2 className={`${styles.display} mt-4 text-[clamp(3rem,8vw,7rem)]`}>{t.lyrics.title[lang]}</h2>
              <p className="mt-6 max-w-md leading-relaxed text-[#F5F1EA]/75">{t.lyrics.text[lang]}</p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A49FB3]">{t.lyrics.privacy[lang]}</p>
            </div>
            <LyricCard title="Après la pluie" artist="Nuit Lumen" />
          </div>
          <figure className="mt-16">
            <div className={styles.window}>
              <Image src="/musichopper/lyrics.webp" alt={t.lyrics.alt[lang]} width={2560} height={1600} sizes="(min-width: 1280px) 1216px, 100vw" className="h-auto w-full" />
            </div>
            <figcaption className={`${styles.mono} mt-3 text-xs text-[#A49FB3]`}>{t.lyrics.note[lang]}</figcaption>
          </figure>
        </section>

        {/* ── Fondu enchaîné ── */}
        <section className="border-y border-[#F5F1EA]/10 bg-[#100D17]">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20 lg:py-28">
            <div>
              <p className={styles.eyebrow}>{t.crossfade.eyebrow[lang]}</p>
              <h2 className={`${styles.display} mt-4 text-[clamp(3rem,7vw,6rem)]`}>{t.crossfade.title[lang]}</h2>
              <p className="mt-6 max-w-md leading-relaxed text-[#F5F1EA]/75">{t.crossfade.text[lang]}</p>
            </div>
            <div className={`${styles.card} p-5 sm:p-7`}>
              <div className={`${styles.mono} mb-5 flex justify-between text-xs`}>
                <span className="flex items-center gap-2 text-[#B9A8FF]"><span className="h-2 w-2 rounded-full bg-[#B9A8FF]" />{t.crossfade.from[lang]}</span>
                <span className="flex items-center gap-2 text-[#FF8A1F]">{t.crossfade.to[lang]}<span className="h-2 w-2 rounded-full bg-[#FF8A1F]" /></span>
              </div>
              <CrossfadeBars />
              <div className={`${styles.mono} mt-3 flex justify-between text-[0.65rem] text-[#A49FB3]`}>
                {['0 s', '3 s', '6 s', '9 s', '12 s'].map((s) => <span key={s}>{s}</span>)}
              </div>
            </div>
          </div>
        </section>

        {/* ── Caractéristiques ── */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div className={`${styles.window} order-2 lg:order-1`}>
              <Image src="/musichopper/settings-1280.webp" alt={t.specs.alt[lang]} width={1280} height={800} sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />
            </div>
            <div className="order-1 lg:order-2">
              <p className={styles.eyebrow}>{t.specs.eyebrow[lang]}</p>
              <h2 className={`${styles.display} mt-4 text-[clamp(3rem,7vw,6rem)]`}>{t.specs.title[lang]}</h2>
              <dl className="mt-8 border-t border-[#F5F1EA]/10">
                {t.specs.rows.map((row) => (
                  <div key={row.label.en} className={styles.specRow}>
                    <dt className={`${styles.mono} text-xs uppercase tracking-wider text-[#A49FB3]`}>{row.label[lang]}</dt>
                    <dd className="text-[#F5F1EA]">{row.value[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ── Téléchargements ── */}
        <section id="download" className="mx-auto max-w-7xl scroll-mt-4 px-5 pb-24 sm:px-8 lg:pb-32">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={styles.eyebrow}>{t.download.eyebrow[lang]} · v{RELEASE.version}</p>
              <h2 className={`${styles.display} mt-4 text-[clamp(3rem,7vw,6rem)]`}>{t.download.title[lang]}</h2>
            </div>
            <a href={RELEASES_URL} className={`${styles.focusRing} text-sm text-[#A49FB3] underline decoration-[#A49FB3]/40 underline-offset-4 hover:text-[#F5F1EA]`}>
              {t.download.all[lang]}
            </a>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3 [&>*]:min-w-0">
            <div className={`${styles.card} p-5`}>
              <h3 className={`${styles.display} mb-4 text-3xl`}>Linux</h3>
              <div className="flex flex-col gap-2">
                <FileRow file={f.deb} label={t.download.linux.deb[lang]} unit={unit} />
                <FileRow file={f.appImage} label={t.download.linux.appImage[lang]} unit={unit} />
              </div>
            </div>
            <div className={`${styles.card} p-5`}>
              <h3 className={`${styles.display} mb-4 text-3xl`}>macOS</h3>
              <div className="flex flex-col gap-2">
                <FileRow file={f.macArm} label={t.download.mac.arm[lang]} unit={unit} />
                <FileRow file={f.macIntel} label={t.download.mac.intel[lang]} unit={unit} />
              </div>
            </div>
            <div className={`${styles.card} flex flex-col p-5`}>
              <h3 className={`${styles.display} mb-4 text-3xl`}>Windows</h3>
              {f.windows ? (
                <FileRow file={f.windows} label="Windows 10 / 11" unit={unit} />
              ) : (
                <div className="flex flex-1 flex-col justify-between gap-4 rounded-xl border border-dashed border-[#F5F1EA]/15 p-4">
                  <p className="text-[#F5F1EA]/80">{t.download.windows.soon[lang]}</p>
                  <a href={RELEASES_URL} className={`${styles.focusRing} text-sm text-[#FF8A1F] underline-offset-4 hover:underline`}>
                    {t.download.windows.follow[lang]} →
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className={`${styles.card} mt-5 min-w-0 p-5 sm:p-6`}>
            <h3 className="font-semibold">{t.download.mac.noteTitle[lang]}</h3>
            <p className="mb-4 mt-1 text-sm leading-relaxed text-[#F5F1EA]/70">{t.download.mac.note[lang]}</p>
            <CopyCommand command={MAC_COMMAND} />
          </div>
        </section>

        {/* ── Appel final ── */}
        <section className={styles.final}>
          <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-20 sm:px-8 md:flex-row md:items-center md:justify-between lg:py-28">
            <div>
              <h2 className={`${styles.display} text-[clamp(3.6rem,10vw,9rem)]`}>{t.final.title[lang]}</h2>
              <p className="mt-5 max-w-md text-lg">{t.final.text[lang]}</p>
            </div>
            <a href="#download" className={styles.playDisc} aria-label={t.final.play[lang]}>
              <svg width="38%" height="38%" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
              </svg>
            </a>
          </div>
        </section>
      </main>

      <footer className="overflow-hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 pt-12 text-sm text-[#A49FB3] sm:flex-row sm:items-start sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <Image src="/musichopper/icon.png" alt="" width={28} height={28} />
            <p>
              {t.footer.by[lang]}{' '}
              <a href={PORTFOLIO_URL} className={`${styles.focusRing} text-[#F5F1EA] underline-offset-4 hover:underline`}>Cedrickogb</a>
              {' · '}
              {/* <a href={REPO_URL} className={`${styles.focusRing} underline-offset-4 hover:text-[#F5F1EA] hover:underline`}>GitHub</a> */}
            </p>
          </div>
          <a href="#top" className={`${styles.focusRing} ${styles.mono} text-xs hover:text-[#F5F1EA]`}>{t.footer.top[lang]} ↑</a>
        </div>
        <p className="mx-auto mt-4 max-w-7xl px-5 text-xs text-[#A49FB3]/70 sm:px-8">{t.footer.covers[lang]}</p>
        <p className={`${styles.display} ${styles.wordmark} mt-10 text-center`} aria-hidden="true">MusicHopper</p>
      </footer>
    </div>
  );
}
