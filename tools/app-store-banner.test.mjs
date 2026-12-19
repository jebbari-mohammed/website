import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { appStoreId, bannerTag, injectBanner, isExcluded, run } from './app-store-banner.mjs';

test('reads the App Store ID from the shared store links', () => {
  assert.equal(appStoreId(), '6760679807');
  assert.equal(bannerTag('6760679807'), '<meta name="apple-itunes-app" content="app-id=6760679807">');
});

test('rejects a store link without a numeric App Store ID', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'asb-'));
  const file = path.join(dir, 'links.json');
  fs.writeFileSync(file, JSON.stringify({ apple: 'https://apps.apple.com/app/your-ai-coach' }));
  assert.throws(() => appStoreId(file), /apple must be/);
});

test('injects once, before </head>, and never twice', () => {
  const tag = bannerTag('6760679807');
  const once = injectBanner('<html><head><title>x</title></head><body></body></html>', tag);
  assert.match(once, /<meta name="apple-itunes-app" content="app-id=6760679807">\n  <\/head>/);
  assert.equal(injectBanner(once, tag), once);
  assert.equal(injectBanner('<p>no head</p>', tag), '<p>no head</p>');
});

test('legal, account, error, verification and draft pages are left alone', () => {
  for (const page of ['privacy-policy.html', 'terms.html', 'terms/index.html', 'email-action.html', '404.html',
    'googlecbf3623a1a73c321.html', 'blog/drafts/a.html']) {
    assert.equal(isExcluded(page), true, page);
  }
  for (const page of ['index.html', 'download/index.html', 'support.html', 'blog/best-accountability-app-for-gym.html',
    'izem-ai-fitness-coach/index.html']) {
    assert.equal(isExcluded(page), false, page);
  }
});

test('run tags every eligible built page', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'asb-'));
  fs.mkdirSync(path.join(dir, 'download'));
  for (const file of ['index.html', 'download/index.html', 'privacy-policy.html']) {
    fs.writeFileSync(path.join(dir, file), '<html><head></head><body></body></html>');
  }
  assert.deepEqual(run(dir, '6760679807'), { injected: 2, skipped: 1 });
  assert.match(fs.readFileSync(path.join(dir, 'download/index.html'), 'utf8'), /app-id=6760679807/);
  assert.doesNotMatch(fs.readFileSync(path.join(dir, 'privacy-policy.html'), 'utf8'), /apple-itunes-app/);
  assert.deepEqual(run(dir, '6760679807'), { injected: 0, skipped: 1 });
});
