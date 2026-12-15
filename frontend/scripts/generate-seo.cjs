// Generate route-specific HTML metadata; preserve the React UI and existing assets.
const fs = require('node:fs');
const path = require('node:path');
const site = require('../src/data/site-seo.json');

const root = path.resolve(__dirname, '..');
const build = path.join(root, 'build');
const template = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': site.origin + '/#person', name: site.name, url: site.origin + '/', sameAs: site.sameAs },
    { '@type': 'WebSite', '@id': site.origin + '/#website', name: site.name + ' — Portfolio', url: site.origin + '/', inLanguage: site.language, publisher: { '@id': site.origin + '/#person' } },
  ],
};

function render(pagePath, page, robots = 'index, follow') {
  const canonical = site.origin + pagePath;
  const meta = (attribute, name, value) => `<meta ${attribute}="${name}" content="${escapeHtml(value)}">`;
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<link rel="canonical" href="${canonical}">`,
    meta('name', 'description', page.description),
    meta('name', 'robots', robots),
    ...Object.entries({
      'og:type': 'website', 'og:site_name': site.name + ' — Portfolio', 'og:locale': 'es_CO',
      'og:title': page.title, 'og:description': page.description, 'og:url': canonical,
      'og:image': site.origin + page.image, 'og:image:alt': page.imageAlt,
    }).map(([key, value]) => meta('property', key, value)),
    ...Object.entries({
      'twitter:card': 'summary_large_image', 'twitter:title': page.title,
      'twitter:description': page.description, 'twitter:image': site.origin + page.image,
      'twitter:image:alt': page.imageAlt,
    }).map(([key, value]) => meta('name', key, value)),
    `<script id="portfolio-structured-data" type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`,
  ].join('');
  return template.replace(/<title>[\s\S]*?<\/title>/, tags);
}

for (const [pagePath, page] of Object.entries(site.pages)) {
  const target = pagePath === '/' ? path.join(build, 'index.html') : path.join(build, pagePath.slice(1) + '.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, render(pagePath, page));
  const imageTarget = path.join(build, page.image.slice(1));
  fs.mkdirSync(path.dirname(imageTarget), { recursive: true });
  fs.copyFileSync(path.join(root, page.imageSource), imageTarget);
}
// Preserve the existing catch-all UI while excluding unknown paths from search.
fs.writeFileSync(path.join(build, '404.html'), render('/', site.pages['/'], 'noindex, follow'));
const urls = Object.keys(site.pages).map((url) => `  <url><loc>${site.origin}${url}</loc></url>`).join('\n');
fs.writeFileSync(path.join(build, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`SEO: generated ${Object.keys(site.pages).length} pages, social images, sitemap and noindex fallback.`);
