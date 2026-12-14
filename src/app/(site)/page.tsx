import Hero from '@/app/components/Hero';
import { SEO, pageMetadata, personJsonLd } from '@/data/seo';
import { getLang } from '@/i18n/server';

export function generateMetadata() {
  const lang = getLang();
  return pageMetadata({ path: '/', lang, description: SEO.description[lang] });
}

/* Le chrome (thème, Navbar, Footer, scanlines, grille) est fourni par
   ThemeProvider dans layout.tsx — cette page ne rend que son contenu.

   Le JSON-LD n'est posé que sur l'accueil : c'est la page qui représente la
   personne, celle que Google doit associer au nom. */
export default function HomePage() {
  const jsonLd = personJsonLd(getLang());
  return (
    <>
      <script
        type="application/ld+json"
        // Contenu 100 % maison (aucune donnée visiteur) : pas d'injection possible.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero />
    </>
  );
}
