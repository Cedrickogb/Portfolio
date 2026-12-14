import type { MetadataRoute } from 'next';
import { QUESTS } from '@/data/constants';
import { SITE_URL } from '@/data/seo';

/* Carte du site soumise à Google Search Console. Les fiches projet sont
   dérivées de QUESTS : un projet ajouté au portfolio y entre tout seul. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: 'monthly',
    priority,
  });

  return [
    page('/', 1),
    page('/projects', 0.8),
    page('/stacks', 0.6),
    page('/contacts', 0.6),
    ...QUESTS.map((quest) => page(`/projects/${quest.id}`, 0.7)),
    page('/musichopper', 0.5),
  ];
}
