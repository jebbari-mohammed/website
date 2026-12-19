import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Cookie-free visit counting (Umami Cloud). The tracker stores nothing on the
// visitor's device, so no consent banner is needed. Legal, support and account
// pages stay script-free, matching the privacy policy.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const MARKER = 'data-izem-visitor-analytics';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function loadConfig(file = path.join(root, 'config/visitor-analytics.json')) {
  const config = JSON.parse(fs.readFileSync(file, 'utf8'));
  const websiteId = String(config.websiteId || '').trim();
  if (websiteId && !UUID.test(websiteId)) throw new Error('visitor-analytics: websiteId must be the Umami website ID (a UUID).');
  if (new URL(config.scriptUrl).protocol !== 'https:') throw new Error('visitor-analytics: scriptUrl must be https.');
  return { ...config, websiteId };
}

export function trackerTag({ scriptUrl, websiteId, domains }) {
  return `<script defer src="${scriptUrl}" data-website-id="${websiteId}" data-domains="${domains}" ${MARKER}="true"></script>`;
}

export function isExcluded(relativePath, { excludedPages = [], excludedFolders = [] }) {
  const rel = relativePath.split(path.sep).join('/');
  const name = rel.replace(/\/index\.html$/, '.html');
  if (excludedPages.includes(rel) || excludedPages.includes(name)) return true;
  return excludedFolders.some(folder => rel === folder || rel.startsWith(`${folder}/`));
}

export function injectTracker(html, tag) {
  if (html.includes(MARKER)) return html;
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

export function run(distDir, config = loadConfig()) {
  if (!config.websiteId) {
    console.log('visitor-analytics: no websiteId in config/visitor-analytics.json, nothing injected.');
    return { injected: 0, skipped: 0 };
  }
  const tag = trackerTag(config);
  let injected = 0, skipped = 0;
  for (const file of htmlFiles(distDir)) {
    if (isExcluded(path.relative(distDir, file), config)) { skipped++; continue; }
    const html = fs.readFileSync(file, 'utf8');
    const next = injectTracker(html, tag);
    if (next !== html) { fs.writeFileSync(file, next); injected++; }
  }
  console.log(`visitor-analytics: tracker on ${injected} pages, ${skipped} legal/support/draft pages left script-free.`);
  return { injected, skipped };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  run(path.resolve(process.argv[2] || path.join(root, 'dist')));
}
