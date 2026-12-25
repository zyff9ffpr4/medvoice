// Builds (1) app/  – the installable offline web app (PWA) and
//        (2) dist/MedVoice-all-languages.html – ONE file with every language inside, opens by double-click.
// Run: node tools/build.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), src = path.join(root, 'src');
const rd = f => fs.readFileSync(path.join(src, f), 'utf8');
const langs = fs.readdirSync(path.join(src, 'langs')).filter(f => f.endsWith('.js')).sort();
const tags = langs.filter(f => f !== 'en.js').map(f => `<script src="langs/${f}"></script>`).join('\n');
const html = rd('index.html').replace('<!--LANGS-->', tags);

// 1) PWA folder
const app = path.join(root, 'app'); fs.rmSync(app, { recursive: true, force: true }); fs.mkdirSync(path.join(app, 'langs'), { recursive: true });
fs.writeFileSync(path.join(app, 'index.html'), html);
for (const f of ['styles.css', 'core.js', 'app.js', 'manifest.json', 'icon.svg']) fs.copyFileSync(path.join(src, f), path.join(app, f));
for (const f of langs) fs.copyFileSync(path.join(src, 'langs', f), path.join(app, 'langs', f));
const files = ['./', 'index.html', 'styles.css', 'core.js', 'app.js', 'manifest.json', 'icon.svg', ...langs.map(f => 'langs/' + f)];
const version = 'medvoice-' + Date.now();
fs.writeFileSync(path.join(app, 'sw.js'), `/* offline cache */
const V=${JSON.stringify(version)},FILES=${JSON.stringify(files)};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
`);

// 2) single file
const inlineJs = code => '<script>\n' + code.replace(/<\/script/gi, '<\\/script') + '\n</script>';
let one = html
  .replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + rd('styles.css') + '\n</style>')
  .replace('<link rel="manifest" href="manifest.json">', '')
  .replace('<link rel="icon" href="icon.svg" type="image/svg+xml">', '<link rel="icon" href="data:image/svg+xml;base64,' + Buffer.from(rd('icon.svg')).toString('base64') + '">');
for (const f of langs) one = one.replace(`<script src="langs/${f}"></script>`, () => inlineJs(rd('langs/' + f)));
one = one.replace('<script src="core.js"></script>', () => inlineJs(rd('core.js'))).replace('<script src="app.js"></script>', () => inlineJs(rd('app.js')));
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'MedVoice-all-languages.html'), one);
if (/src="(langs|core|app)/.test(one)) throw new Error('single file still references external scripts');
console.log(`Built app/ (${files.length} files) and dist/MedVoice-all-languages.html (${(one.length / 1024).toFixed(0)} KB, ${langs.length} languages)`);
