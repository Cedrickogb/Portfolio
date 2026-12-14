import type { Metadata } from 'next';
import type { Lang } from '@/i18n/lang';
import { PROFILE } from './constants';

/**
 * Tout ce que les moteurs de recherche lisent, au même endroit.
 *
 * Le portfolio doit sortir sur une recherche du nom de Cédrick. Pour ça, Google
 * a besoin de trois choses qui manquaient : un titre et une description qui
 * contiennent le nom et le métier, une carte du site (`sitemap.ts`), et des
 * données structurées qui relient explicitement cette adresse à la personne et
 * à ses profils GitHub / LinkedIn (`personJsonLd`).
 */

/** Adresse publique. Surchargée par `NEXT_PUBLIC_SITE_URL` le jour d'un nom de domaine. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://cedrickogb.vercel.app').replace(/\/$/, '');

export const SOCIALS = {
  github: 'https://github.com/Cedrickogb',
  linkedin: 'https://www.linkedin.com/in/c%C3%A9drick-ogoubiyi-80510132b/',
} as const;

/**
 * Variantes du nom telles qu'on les tape : sans accent, en casse normale.
 * Google replie souvent les accents, mais pas toujours — mieux vaut les
 * déclarer que parier dessus.
 */
export const NAME_VARIANTS = ['Cedrick OGOUBIYI', 'Cédrick Ogoubiyi', 'Cedrick Ogoubiyi'];

export const SEO = {
  title: {
    en: `${PROFILE.name} — Frontend Engineer`,
    fr: `${PROFILE.name} — Ingénieur frontend`,
  },
  description: {
    en: `${PROFILE.name}, frontend engineer based in Cotonou, Benin. Four years shipping React, Next.js and Vue apps to production — TrustFlow, collaborative design tools, and more. Portfolio, projects and contact.`,
    fr: `${PROFILE.name}, ingénieur frontend basé à Cotonou, Bénin. Quatre ans à livrer des applications React, Next.js et Vue en production — TrustFlow, outils de conception collaboratifs, et plus. Portfolio, projets et contact.`,
  },
  pages: {
    projects: {
      title: { en: 'Projects', fr: 'Projets' },
      description: {
        en: `Projects shipped by ${PROFILE.name}: SaaS, real-time collaborative tools, in-browser design studios and desktop apps.`,
        fr: `Projets livrés par ${PROFILE.name} : SaaS, outils collaboratifs temps réel, studios de conception dans le navigateur et applications desktop.`,
      },
    },
    stacks: {
      title: { en: 'Tech stack', fr: 'Stack technique' },
      description: {
        en: `The technologies ${PROFILE.name} works with — React, Next.js, Vue, TypeScript, Tailwind, Supabase, Three.js — each linked to the projects that use it.`,
        fr: `Les technologies qu'utilise ${PROFILE.name} — React, Next.js, Vue, TypeScript, Tailwind, Supabase, Three.js — chacune reliée aux projets qui s'en servent.`,
      },
    },
    contacts: {
      title: { en: 'Contact', fr: 'Contact' },
      description: {
        en: `Get in touch with ${PROFILE.name}, frontend engineer in Cotonou, Benin: email, phone, GitHub and LinkedIn.`,
        fr: `Contacter ${PROFILE.name}, ingénieur frontend à Cotonou, Bénin : e-mail, téléphone, GitHub et LinkedIn.`,
      },
    },
  },
} as const;

/** Carte de partage par défaut, générée par app/og.png/route.tsx. */
export const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: `${PROFILE.name} — Frontend Engineer`,
};

export const ogLocale = (lang: Lang) => (lang === 'fr' ? 'fr_FR' : 'en_US');

/**
 * Données structurées schema.org de la page d'accueil.
 *
 * `sameAs` est le point clé : c'est lui qui dit à Google que ce site, le GitHub
 * et le LinkedIn désignent **la même personne**. Le profil LinkedIn sort déjà
 * sur le nom ; ce lien lui permet de faire remonter le portfolio avec lui.
 */
export function personJsonLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: PROFILE.name,
        alternateName: NAME_VARIANTS,
        givenName: 'Cédrick',
        familyName: 'OGOUBIYI',
        jobTitle: PROFILE.role[lang],
        description: SEO.description[lang],
        url: SITE_URL,
        address: { '@type': 'PostalAddress', addressLocality: 'Cotonou', addressCountry: 'BJ' },
        knowsAbout: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Three.js', 'Frontend development'],
        sameAs: [SOCIALS.github, SOCIALS.linkedin],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: PROFILE.name,
        alternateName: 'Uppercase+',
        inLanguage: lang,
        author: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };
}

/**
 * Métadonnées d'une page du site.
 *
 * Next fusionne `openGraph` de façon superficielle : un enfant qui en déclare
 * un remplace entièrement celui du parent. On reconstruit donc ici l'objet
 * complet (nom du site, langue, type), sinon chaque page perdrait ces champs.
 */
export function pageMetadata({
  path,
  lang,
  title,
  description,
  image,
}: {
  path: string;
  lang: Lang;
  /** Absent : le titre par défaut du site, sans gabarit (page d'accueil). */
  title?: string;
  description: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
}): Metadata {
  const img = image ?? OG_IMAGE;
  const fullTitle = title ? `${title} | ${PROFILE.name}` : SEO.title[lang];
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: path === '/' ? 'profile' : 'website',
      siteName: PROFILE.name,
      locale: ogLocale(lang),
      url: path,
      title: fullTitle,
      description,
      images: [img],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [img.url],
    },
  };
}
