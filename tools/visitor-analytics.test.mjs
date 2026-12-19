import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { injectTracker, isExcluded, run, trackerTag, MARKER } from './visitor-analytics.mjs';

const config = {
  scriptUrl: 'https://cloud.umami.is/script.js',
  websiteId: '00000000-0000-4000-8000-000000000000',
  domains: 'youraicoach.life',
  excludedPages: ['privacy-policy.html', 'terms.html', 'support.html', 'email-action.html', 'download.html'],
  excludedFolders: ['blog/drafts'],
};

test('injects once, before </head>', () => {
  const once = injectTracker('<html><head><title>x</title></head><body></body></html>', trackerTag(config));
  assert.match(once, new RegExp(`${MARKER}="true"></script>\\n  </head>`));
  assert.equal(injectTracker(once, trackerTag(config)), once);
});

test('legal, support, account and draft pages stay script-free', () => {
  for (const page of ['privacy-policy.html', 'terms/index.html', 'support.html', 'email-action.html', 'download/index.html', 'blog/drafts/a.html']) {
    assert.equal(isExcluded(page, config), true, page);
  }
  for (const page of ['index.html', 'blog/how-to-use-ai-personal-trainer.html', 'tools/index.html']) {
    assert.equal(isExcluded(page, config), false, page);
  }
});

test('empty websiteId injects nothing', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'va-'));
  fs.writeFileSync(path.join(dir, 'index.html'), '<head></head>');
  assert.deepEqual(run(dir, { ...config, websiteId: '' }), { injected: 0, skipped: 0 });
  assert.equal(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), '<head></head>');
  run(dir, config);
  assert.match(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), /data-website-id="00000000/);
});
