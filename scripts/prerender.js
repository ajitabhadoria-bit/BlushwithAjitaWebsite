// After `vite build`, render every route to its own static HTML file so search engines
// see full content + per-page meta tags without running JavaScript. Also writes
// sitemap.xml, robots.txt and 404.html.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = 'dist';
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const { render, ROUTES, headHtml, SITE } = await import(pathToFileURL('dist-ssr/entry-server.js').href);

const page = (url, metaPath = url) =>
  template.replace('<!--app-head-->', headHtml(metaPath)).replace('<!--app-html-->', render(url));

for (const r of ROUTES) {
  const file = r.path === '/' ? join(dist, 'index.html') : join(dist, r.path.slice(1), 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  const html = page(r.path);
  writeFileSync(file, html);
  // Also /about.html so "/about" (no trailing slash) resolves on every static host.
  if (r.path !== '/') writeFileSync(join(dist, `${r.path.slice(1)}.html`), html);
  console.log('prerendered', r.path);
}
writeFileSync(join(dist, '404.html'), page('/404', '/404'));

const today = new Date().toISOString().slice(0, 10);
const prio = (p) => (p === '/' ? '1.0' : p.startsWith('/bridal-makeup-artist-') ? '0.9' : '0.7');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>${SITE.url}${r.path === '/' ? '/' : r.path}</loc><lastmod>${today}</lastmod><priority>${prio(r.path)}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

rmSync('dist-ssr', { recursive: true, force: true });
console.log(`done: ${ROUTES.length} pages + 404, sitemap.xml, robots.txt`);
