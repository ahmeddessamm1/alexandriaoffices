// Generates the share image, app icons and manifest from the Pharos mark and drawing.
// Needs IBM Plex Sans Arabic installed as a system font for the share image text (see README). Run: node scripts/make-brand-assets.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const C = { blue: '#1f4f8f', ink: '#111418', muted: '#4f5661', plane: '#e8e8e3', line: '#d6d6d0' };
const B = { name: 'Alexandria Offices', nameAr: 'مكاتب إسكندرية', short: 'Alex Offices',
  line: ['Offices, company setup and business districts,', 'fact-checked in English and Arabic'] };

const tower = (fill) => `<g fill="${fill}">
  <path d="M21.5 54 23 34h18l1.5 20Z"/><rect x="21" y="31.5" width="22" height="2.5"/>
  <path d="M25.5 31.5 26.4 20h11.2l.9 11.5Z"/><rect x="25.2" y="18" width="13.6" height="2"/>
  <rect x="28.6" y="12.5" width="6.8" height="5.5"/><circle cx="32" cy="8.6" r="2.8"/>
  <path d="M36.4 7.9 54 4.6v8.4L36.4 9.3ZM27.6 7.9 10 4.6v8.4l17.6-3.7Z" opacity=".7"/>
  <rect x="13" y="54" width="38" height="2.4"/></g>`;

// App icons: full-bleed blue square (safe for maskable cropping) with the white tower.
const square = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${C.blue}"/><g transform="translate(8 7) scale(.75)">${tower('#fff')}</g></svg>`;
for (const [size, file] of [[180, 'apple-touch-icon.png'], [192, 'icon-192.png'], [512, 'icon-512.png']]) {
  await sharp(Buffer.from(square(size))).png().toFile(`public/${file}`);
}
const tile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${C.blue}"/>${tower('#fff')}</svg>`;
writeFileSync('public/favicon.svg', tile + '\n');
await sharp(Buffer.from(tile), { density: 300 }).resize(32, 32).png().toFile('public/favicon-32.png');

// Share image: the hero in miniature, the Pharos elevation standing on the ground line.
const cx = 0, T1 = { yb: 520, yt: 300, wb: 200, wt: 172 }, T2 = { yb: 288, yt: 176, wb: 128, wt: 112 }, T3 = { yb: 166, yt: 112, wb: 68, wt: 62 };
const poly = (t) => `${cx - t.wb / 2},${t.yb} ${cx + t.wb / 2},${t.yb} ${cx + t.wt / 2},${t.yt} ${cx - t.wt / 2},${t.yt}`;
const edge = (t, y, s) => cx + s * (t.wb / 2 - ((t.yb - y) / (t.yb - t.yt)) * ((t.wb - t.wt) / 2));
const courses = (t, step) => { let d = ''; for (let y = t.yb - step; y > t.yt + 4; y -= step) d += `M${edge(t, y, -1).toFixed(1)} ${y}H${edge(t, y, 1).toFixed(1)}`; return d; };
const stone = `fill="#fff" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"`;
const pharos = `<g>
  <path d="M-8 88-178 60v62l170-28ZM8 88 178 60v62L8 94Z" fill="${C.blue}" opacity=".16"/>
  <rect x="-110" y="520" width="220" height="20" ${stone}/><polygon points="${poly(T1)}" ${stone}/>
  <rect x="-94" y="288" width="188" height="12" ${stone}/><rect x="-91" y="270" width="8" height="18" rx="3" ${stone}/><rect x="83" y="270" width="8" height="18" rx="3" ${stone}/>
  <polygon points="${poly(T2)}" ${stone}/><rect x="-62" y="166" width="124" height="10" ${stone}/>
  <polygon points="${poly(T3)}" ${stone}/><rect x="-38" y="104" width="76" height="8" ${stone}/><path d="M-32 78Q0 52 32 78Z" ${stone}/>
  <path d="${courses(T1, 22)}${courses(T2, 16)}M-26.5 288-23.2 176M26.5 288 23.2 176M-26 164v-50M-21 164v-50M21 164v-50M26 164v-50" fill="none" stroke="${C.ink}" stroke-width=".75" opacity=".35"/>
  ${[338, 392, 446].map((y) => [-40, 0, 40].map((x) => `<rect x="${x - 3.5}" y="${y}" width="7" height="18" rx="1" fill="${C.ink}" opacity=".8"/>`).join('')).join('')}
  ${[-25, -9, 7, 23].map((x) => `<rect x="${x - 1.5}" y="78" width="3" height="26" ${stone}/>`).join('')}
  <path d="M0 60V44" stroke="${C.ink}" stroke-width="1.5"/><circle cx="0" cy="41" r="3" ${stone}/>
  <circle cx="0" cy="91" r="8" fill="${C.blue}"/>
</g>`;
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.plane}"/>
  <g transform="translate(940 34) scale(1.04)">${pharos}</g>
  <path d="M700 596H1180" stroke="${C.ink}" stroke-width="2.5"/>
  <g transform="translate(76 74) scale(1.25)">${tower(C.ink).replace('opacity=".7"', `fill="${C.blue}" opacity=".85"`).replace('<circle cx="32" cy="8.6" r="2.8"/>', `<circle cx="32" cy="8.6" r="2.8" fill="${C.blue}"/>`)}</g>
  <text x="170" y="138" font-family="IBM Plex Sans Arabic" font-weight="bold" font-size="60" fill="${C.ink}">${B.name}</text>
  <text x="170" y="204" font-family="IBM Plex Sans Arabic" font-weight="bold" font-size="44" fill="${C.muted}">${B.nameAr}</text>
  <text x="80" y="330" font-family="IBM Plex Sans Arabic" font-size="32" fill="${C.ink}">${B.line[0]}</text>
  <text x="80" y="376" font-family="IBM Plex Sans Arabic" font-size="32" fill="${C.ink}">${B.line[1]}</text>
  <path d="M80 452H600" stroke="${C.line}" stroke-width="2"/>
  <text x="80" y="500" font-family="IBM Plex Sans Arabic" font-size="26" fill="${C.blue}">From company registration to your first hire</text>
  <text x="80" y="580" font-family="IBM Plex Sans Arabic" font-size="24" fill="${C.muted}">alexandriaoffices.com</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og-default.png');

writeFileSync('public/manifest.webmanifest', JSON.stringify({
  name: B.name, short_name: B.short, start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: C.blue,
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
  ],
}, null, 2) + '\n');
console.log('brand assets written');
