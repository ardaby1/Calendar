// src/index.html dosyasını uygulama için www/ klasörüne hazırlar:
// Google Fonts bağlantılarını yerel yazı tipi dosyalarıyla değiştirir (uygulama internetsiz de açılır).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let html = fs.readFileSync(path.join(root, 'src/index.html'), 'utf8');
html = html
  .replace(/<link rel="preconnect"[^>]*>\n?/g, '')
  .replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link href="fonts/archivo.css" rel="stylesheet">');
if (html.includes('fonts.googleapis.com')) throw new Error('Google Fonts bağlantısı kaldı');
fs.writeFileSync(path.join(root, 'www/index.html'), html);
console.log('www/index.html hazır');
