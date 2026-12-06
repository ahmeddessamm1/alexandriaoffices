// Generates share image + app icons from the logo SVG. Run: node scripts/make-brand-assets.mjs
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const B = { brand: '#16264a', accent: '#a8792c', bg: '#f7f7f4', ink: '#111a2e', soft: '#4b5568',
  name: 'Alexandria Offices', nameAr: 'مكاتب إسكندرية', line: 'Set up your office in Alexandria, Egypt', short: 'Alex Offices' };
const logo = readFileSync('public/favicon.svg', 'utf8');
const inner = logo.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${B.bg}"/>
  <g transform="translate(80,80) scale(2)">${inner}</g>
  <text x="80" y="330" font-family="DejaVu Sans" font-weight="bold" font-size="72" fill="${B.ink}">${B.name}</text>
  <text x="80" y="405" font-family="DejaVu Sans" font-size="40" fill="${B.soft}">${B.line}</text>
  <text x="80" y="490" xml:space="preserve" font-family="DejaVu Sans" font-weight="bold" font-size="48" fill="${B.brand}" text-anchor="start">${B.nameAr}</text>
  <circle cx="1040" cy="140" r="34" fill="${B.accent}"/>
  <path d="M1004 190h72v64h-72zM984 262h112v90H984zM956 360h168v150H956z" fill="${B.brand}"/>
  <path d="M880 430h56v80h-56z" fill="${B.brand}" opacity=".18"/>
  <path d="M700 512h460" stroke="${B.accent}" stroke-width="6" stroke-linecap="round"/>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og-default.png');
for (const [size, file] of [[180, 'apple-touch-icon.png'], [192, 'icon-192.png'], [512, 'icon-512.png'], [32, 'favicon-32.png']]) {
  await sharp(Buffer.from(logo)).resize(size, size).png().toFile(`public/${file}`);
}
writeFileSync('public/manifest.webmanifest', JSON.stringify({
  name: B.name, short_name: B.short, start_url: '/', display: 'browser', background_color: B.bg, theme_color: B.brand,
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2) + '\n');
console.log('brand assets written');
