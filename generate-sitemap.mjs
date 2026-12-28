#!/usr/bin/env node
import { writeFile } from 'node:fs/promises';
const base = (process.env.HDI_SITE_URL || process.argv[2] || '').trim().replace(/\/$/, '');
if (!/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(base)) {
  console.error('Set HDI_SITE_URL to your real HTTPS production origin, e.g. https://www.example.com (replace with your own domain).');
  process.exit(1);
}
const urls = [`${base}/`, `${base}/404.html`];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(new URL('../sitemap.xml', import.meta.url), xml, 'utf8');
console.log('Created sitemap.xml for', base);
