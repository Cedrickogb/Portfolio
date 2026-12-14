import Projects from '@/app/components/Projectss';
import { SEO, pageMetadata } from '@/data/seo';
import { getLang } from '@/i18n/server';
// import Exps from '@/app/components/Experiences';

export function generateMetadata() {
  const lang = getLang();
  const page = SEO.pages.projects;
  return pageMetadata({ path: '/projects', lang, title: page.title[lang], description: page.description[lang] });
}

export default function ProjectsPage() {
  return <div className=""><Projects /></div>;
  // return <div className=""><Exps /></div>;
}
