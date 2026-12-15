import site from '../data/site-seo.json';

export function getPageSeo(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = site.pages[path];
  return {
    ...(page || site.pages['/']),
    canonical: site.origin + (page ? path : '/'),
    robots: page ? 'index, follow' : 'noindex, follow',
    image: site.origin + (page || site.pages['/']).image,
  };
}

export function getStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': site.origin + '/#person', name: site.name, url: site.origin + '/', sameAs: site.sameAs },
      { '@type': 'WebSite', '@id': site.origin + '/#website', name: site.name + ' — Portfolio', url: site.origin + '/', inLanguage: site.language, publisher: { '@id': site.origin + '/#person' } },
    ],
  };
}

export { site };
