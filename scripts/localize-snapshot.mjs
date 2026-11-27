import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const mappings = JSON.parse(await readFile(new URL('./localized-assets.json', import.meta.url), 'utf8'));
const paths = new Map(Object.entries(mappings.html));
const urls = [...paths.keys()].sort((a, b) => b.length - a.length);
const escaped = urls.map(url => url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const assetUrls = new RegExp(escaped.join('|'), 'g');

export function localizeSnapshot(html) {
  return html
    .replace(assetUrls, url => paths.get(url))
    .replace(/<link href="https:\/\/fonts\.(?:googleapis|gstatic)\.com" rel="preconnect"(?: crossorigin="anonymous")?\/>/g, '')
    .replace('google: {    families: ["Hanken Grotesk:300,400,500,600,700"]  }', 'custom: {    families: ["Hanken Grotesk:n3,n4,n5,n6,n7"], urls: ["/assets/css/hanken-grotesk.css"]  }');
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const snapshot = new URL('../snapshot/index.html', import.meta.url);
  const html = await readFile(snapshot, 'utf8');
  await writeFile(snapshot, localizeSnapshot(html), 'utf8');
}
