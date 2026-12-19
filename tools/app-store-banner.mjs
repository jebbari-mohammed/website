import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Safari on iPhone shows Apple's Smart App Banner ("Get" / "Open") when a page
// carries this meta tag. Other browsers ignore it. It adds no script, so the
// no-JavaScript /download/ chooser can carry it too. Legal and account pages
// stay without it.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const EXCLUDED_PAGES = ['privacy-policy.html', 'terms.html', 'email-action.html', '404.html'];
export const EXCLUDED_FOLDERS = ['blog/drafts'];

export function appStoreId(file = path.join(root, 'src/content/store-links.json')) {
  const { apple } = JSON.parse(fs.readFileSync(file, 'utf8'));
  const match = /^https:\/\/apps\.apple\.com\/app\/id(\d+)$/.exec(apple || '');
  if (!match) throw new Error('app-store-banner: store-links.json apple must be https://apps.apple.com/app/id<number>.');
  return match[1];
}

export function bannerTag(appId) {
  return `<meta name="apple-itunes-app" content="app-id=${appId}">`;
}

export function isExcluded(relativePath) {
  const rel = relativePath.split(path.sep).join('/');
  const name = rel.replace(/\/index\.html$/, '.html');
  if (EXCLUDED_PAGES.includes(rel) || EXCLUDED_PAGES.includes(name)) return true;
  // Search Console ownership files are bare verification pages.
  if (/^google[0-9a-f]+\.html$/.test(rel)) return true;
  return EXCLUDED_FOLDERS.some(folder => rel === folder || rel.startsWith(`${folder}/`));
}

export function injectBanner(html, tag) {
  if (/<meta\s+name=["']apple-itunes-app["']/i.test(html)) return html;
  if (!/<\/head>/i.test(html)) return html;
  return html.replace(/<\/head>/i, `    ${tag}\n  </head>`);
}

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.isFile() && entry.name.endsWith('.html') ? [full] : [];
  });
}

export function run(distDir, appId = appStoreId()) {
  const tag = bannerTag(appId);
  let injected = 0, skipped = 0;
  for (const file of htmlFiles(distDir)) {
    if (isExcluded(path.relative(distDir, file))) { skipped++; continue; }
    const html = fs.readFileSync(file, 'utf8');
    const next = injectBanner(html, tag);
    if (next !== html) { fs.writeFileSync(file, next); injected++; }
  }
  console.log(`app-store-banner: Smart App Banner on ${injected} pages, ${skipped} legal/account pages left without it.`);
  return { injected, skipped };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  run(path.resolve(process.argv[2] || path.join(root, 'dist')));
}
