// www/ klasöründen telefona "Ana Ekrana Ekle" ile kurulabilen web sürümünü üretir: docs/app/
// GitHub Pages bu klasörü https://ardaby1.github.io/Calendar/app/ adresinde yayınlar.
// Önce `npm run build` çalışmış olmalı. Simgeler resources/icon.png'den üretilmiş olarak
// docs/app/icons/ içinde durur (simge değişirse bu üç dosyayı yeniden üret).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const root = path.join(__dirname, '..');
const src = path.join(root, 'www');
const out = path.join(root, 'docs/app');

// Eski dosyaları sil (simgeler hariç), www'yi kopyala
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f !== 'icons') fs.rmSync(path.join(out, f), { recursive: true });
const files = [];
(function copy(dir, rel) {
  for (const f of fs.readdirSync(dir)) {
    if (f === 'gizlilik.html') continue; // gizlilik sayfası zaten docs/ içinde
    const s = path.join(dir, f), r = rel ? rel + '/' + f : f;
    if (fs.statSync(s).isDirectory()) { fs.mkdirSync(path.join(out, r), { recursive: true }); copy(s, r); }
    else { fs.copyFileSync(s, path.join(out, r)); files.push(r); }
  }
})(src, '');

// Ana ekran simgesi, tam ekran açılış ve çevrimdışı çalışma
let html = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
const head = [
  '<link rel="manifest" href="manifest.webmanifest">',
  '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">',
  '<meta name="apple-mobile-web-app-capable" content="yes">',
  '<meta name="mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-status-bar-style" content="default">',
  '<meta name="apple-mobile-web-app-title" content="Takvimim">',
].join('\n');
html = html.replace('<meta name="theme-color" content="#c1121f">', m => m + '\n' + head);
if (!html.includes('rel="manifest"')) throw new Error('theme-color satırı bulunamadı');
html = html.replace(/<\/body>/, `<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));</script>\n</body>`);
fs.writeFileSync(path.join(out, 'index.html'), html);

fs.writeFileSync(path.join(out, 'manifest.webmanifest'), JSON.stringify({
  name: 'Takvimim', short_name: 'Takvimim', start_url: './', scope: './', display: 'standalone',
  background_color: '#ffffff', theme_color: '#c1121f',
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2));

// Çevrimdışı önbellek: dosyalar değişince sürüm değişir, telefon yenisini alır
const all = ['./', ...files, 'manifest.webmanifest', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png'];
const hash = crypto.createHash('sha1');
for (const f of files) hash.update(fs.readFileSync(path.join(out, f)));
const ver = hash.digest('hex').slice(0, 10);
fs.writeFileSync(path.join(out, 'sw.js'), `const C='takvimim-${ver}',F=${JSON.stringify(all)};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
`);
console.log(`docs/app hazır (${files.length} dosya, önbellek ${ver})`);
