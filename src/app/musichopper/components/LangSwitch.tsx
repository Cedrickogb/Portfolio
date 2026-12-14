'use client';

import { useLang } from '@/i18n/LangProvider';
import { LANG_LABEL, LANG_NAME, OTHER_LANG } from '@/i18n/lang';
import styles from '../musichopper.module.css';

/* Bascule FR / EN : même cookie que le reste du portfolio. */
export default function LangSwitch() {
  const { lang, toggle } = useLang();
  const next = OTHER_LANG[lang];
  return (
    <button
      type="button"
      onClick={toggle}
      lang={next}
      aria-label={LANG_NAME[next]}
      className={`${styles.focusRing} ${styles.mono} rounded-full border border-[#F5F1EA]/15 px-3 py-1.5 text-xs text-[#F5F1EA]/80 transition-colors hover:border-[#F5F1EA]/40 hover:text-[#F5F1EA]`}
    >
      {LANG_LABEL[next]}
    </button>
  );
}
