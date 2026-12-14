import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/seo';

/* /game reste explorable : il porte lui-même `noindex`, et Google ne peut lire
   ce `noindex` que s'il a le droit d'ouvrir la page. Le lui interdire ici
   pourrait au contraire le faire apparaître en résultat « sans description ». */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
