import Contact from '@/app/components/Contact';
import { SEO, pageMetadata } from '@/data/seo';
import { getLang } from '@/i18n/server';

export function generateMetadata() {
  const lang = getLang();
  const page = SEO.pages.contacts;
  return pageMetadata({ path: '/contacts', lang, title: page.title[lang], description: page.description[lang] });
}

export default function ContactsPage() {
  return <div className=""><Contact /></div>;
}
