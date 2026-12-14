import Stacks from '@/app/components/TechStack';
import { SEO, pageMetadata } from '@/data/seo';
import { getLang } from '@/i18n/server';

export function generateMetadata() {
  const lang = getLang();
  const page = SEO.pages.stacks;
  return pageMetadata({ path: '/stacks', lang, title: page.title[lang], description: page.description[lang] });
}

export default function StacksPage() {
  return <div className=""><Stacks /></div>;
}
