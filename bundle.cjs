// SPDX-License-Identifier: Apache-2.0
// A single HTML request should render every tab, even on high-latency connections.
const fs = require('node:fs');
const path = require('node:path');
const { gzipSync } = require('node:zlib');
const assert = require('node:assert/strict');
const source = path.join(__dirname, 'site');
const read = file => fs.readFileSync(path.join(source, file), 'utf8');
const output = path.resolve(process.argv[2] || 'dist');
assert.notEqual(output, source);
const icons = new Set();
let html = read('index.html').replace('<link rel="preload" as="image" href="./art/today.svg">', '');
html = html.replace(/\.\/(?:art\/)?[a-z]+\.svg/g, file => {
  const svg = read(file);
  assert(Buffer.byteLength(svg) < 6100 && !/<script|<image/i.test(svg));
  icons.add(file);
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
});
assert.equal(icons.size, 17);
const feedback = read('feedback.js');
assert(!feedback.includes('</script>'));
html = html.replace('<script src="./feedback.js"></script>', () => `<script>${feedback}</script>`);
html = html.replace('<div id="root"></div>',
  '<div id="root"><p role="status" style="padding:32px 18px;text-align:center;color:#2b406c">正在打开见世界家庭电台…</p></div>');
assert(!/data:audio|src="\.\/feedback|\.\/art\//.test(html));
assert.equal((html.match(/\.mp3"/g) || []).length, 54);
const size = gzipSync(html).length;
assert(size < 165000);
fs.mkdirSync(output, {recursive: true});
fs.writeFileSync(path.join(output, 'index.html'), html);
console.log('Seven-day family preview, gzip bytes:', size);
