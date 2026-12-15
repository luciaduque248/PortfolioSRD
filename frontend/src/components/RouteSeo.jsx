import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageSeo, getStructuredData, site } from '../lib/seo';

function setMeta(attribute, name, content) {
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export default function RouteSeo() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const page = getPageSeo(pathname);
    document.title = page.title;
    document.documentElement.lang = site.language;
    setMeta('name', 'description', page.description);
    setMeta('name', 'robots', page.robots);
    for (const [name, content] of Object.entries({
      'og:type': 'website', 'og:site_name': site.name + ' — Portfolio', 'og:locale': 'es_CO',
      'og:title': page.title, 'og:description': page.description, 'og:url': page.canonical,
      'og:image': page.image, 'og:image:alt': page.imageAlt,
    })) setMeta('property', name, content);
    for (const [name, content] of Object.entries({
      'twitter:card': 'summary_large_image', 'twitter:title': page.title,
      'twitter:description': page.description, 'twitter:image': page.image,
      'twitter:image:alt': page.imageAlt,
    })) setMeta('name', name, content);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = page.canonical;
    let structured = document.getElementById('portfolio-structured-data');
    if (!structured) {
      structured = document.createElement('script');
      structured.id = 'portfolio-structured-data';
      structured.type = 'application/ld+json';
      document.head.appendChild(structured);
    }
    structured.textContent = JSON.stringify(getStructuredData());
  }, [pathname]);
  return null;
}
