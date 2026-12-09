import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { alertsRss, publicUrl } from '../server/rss.mjs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const snapshot = read('miniprogram/shared/snapshot.json').replaceAll('<', '\\u003c');
const scripts = ['designer-assets.js', 'designer-catalog.js', 'reader.js', 'app.js'];
const html = read('web/index.html')
  .replace('<link rel="stylesheet" href="/designer.css">', '<style>' + read('web/designer.css') + '</style>')
  .replace(/  <script defer.*\n/g, '')
  .replace('</body>', '<script>const IT_WARNING_SNAPSHOT=' + snapshot.trim() + ';\n' +
    scripts.map(name => read('web/' + name)).join('\n') + '</script></body>');
writeFileSync(new URL('../preview.html', import.meta.url), html);
writeFileSync(new URL('../miniprogram/shared/snapshot.js', import.meta.url), 'module.exports = ' + snapshot.trim() + ';\n');

const pages = new URL('../docs/', import.meta.url);
mkdirSync(pages, { recursive: true });
writeFileSync(new URL('index.html', pages), html.replace('</head>', '  <link rel="license" href="./brand-icons.txt">\n</head>'));
writeFileSync(new URL('feed.xml', pages), alertsRss(JSON.parse(snapshot),publicUrl()));
writeFileSync(new URL('.nojekyll', pages), '');
for (const name of ['brand-icons.txt', 'monai-label-apache-2.0.txt']) {
  copyFileSync(new URL('../miniprogram/licenses/' + name, import.meta.url), new URL(name, pages));
}
