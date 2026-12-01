import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.gammacnc.it';
  const routes = ['', '/azienda', '/lavorazioni', '/macchinari', '/rivenditore-macchine-utensile', '/lavora-con-noi', '/contatti', '/privacy'];
  return routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date(), changeFrequency: route === '' ? 'monthly' : 'yearly', priority: route === '' ? 1 : .7 }));
}
