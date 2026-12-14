'use client';

import { useState } from 'react';
import { useLang } from '@/i18n/LangProvider';
import { copy } from '../content';
import styles from '../musichopper.module.css';

/* Une commande à copier (le déblocage de l'app sur Mac). */
export default function CopyCommand({ command }: { command: string }) {
  const { lang } = useLang();
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Presse-papiers refusé : la commande reste sélectionnable à la main */
    }
  };

  return (
    <div className="flex items-stretch overflow-hidden rounded-xl border border-[#F5F1EA]/10 bg-black/40">
      <code className={`${styles.mono} min-w-0 flex-1 overflow-x-auto whitespace-nowrap px-4 py-3 text-[0.78rem] text-[#F5F1EA]/90`}>
        {command}
      </code>
      <button
        type="button"
        onClick={onCopy}
        className={`${styles.focusRing} shrink-0 border-l border-[#F5F1EA]/10 px-4 text-sm font-medium text-[#F5F1EA] transition-colors hover:bg-[#FF8A1F]/15`}
        aria-live="polite"
      >
        {copied ? copy.download.copied[lang] : copy.download.copy[lang]}
      </button>
    </div>
  );
}
