import { NextResponse, type NextRequest } from 'next/server';

/* Sert la landing MusicHopper sur son propre domaine.
   Toute requête dont le premier mot de l'hôte est « musichopper » est réécrite
   vers /musichopper, ce qui couvre :
   - un domaine Vercel ajouté au projet : musichopper-cedrickogb.vercel.app
   - plus tard, un vrai sous-domaine : musichopper.ton-domaine.com
   Le reste du portfolio n'est pas touché. */

const HOST_PATTERN = /^musichopper([.-]|$)/i;
const BASE = '/musichopper';

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') ?? '';
  if (!HOST_PATTERN.test(host)) return NextResponse.next();

  const { pathname } = request.nextUrl;
  // Déjà sous /musichopper (images de public/musichopper par ex.) : rien à faire
  if (pathname === BASE || pathname.startsWith(`${BASE}/`)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = pathname === '/' ? BASE : `${BASE}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Ni les fichiers de Next, ni l'API, ni les fichiers avec extension (favicon, images…)
  matcher: ['/((?!_next/|api/|.*\\..*).*)'],
};
