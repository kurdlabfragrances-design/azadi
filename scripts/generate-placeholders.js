// Generates elegant placeholder SVG food images using the restaurant palette.
// Run: node scripts/generate-placeholders.js
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'images', 'food');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Palette pairs [startColor, endColor]
const PALETTES = [
  ['#14352b', '#e8ddd0'], // forest -> beige
  ['#1a3c34', '#faf5ee'], // forest -> cream
  ['#0d2a22', '#d4c4b0'], // deep forest -> beige
  ['#1c4a3f', '#ede3d5'], // green -> beige
  ['#14352b', '#d4b57a'], // forest -> gold-light
  ['#2a5546', '#f7f3ec'], // light green -> cream
  ['#0f2e26', '#e8ddd0'], // deep -> beige
  ['#1a3c34', '#c9a96a'], // forest -> gold
  ['#14352b', '#f7f3ec'], // forest -> cream
  ['#1c4a3f', '#ede3d5'], // green -> beige
  ['#0d2a22', '#d4c4b0'], // deep -> beige
  ['#14352b', '#e8ddd0'], // forest -> beige
  ['#1a3c34', '#faf5ee'], // forest -> cream
  ['#0f2e26', '#d4b57a'], // deep -> gold
  ['#2a5546', '#e8ddd0'], // light green -> beige
  ['#1c4a3f', '#f7f3ec'], // green -> cream
  ['#14352b', '#c9a96a'], // forest -> gold
  ['#1a3c34', '#ede3d5'], // forest -> beige
  ['#0d2a22', '#faf5ee'], // deep -> cream
  ['#1c4a3f', '#d4c4b0'], // green -> beige
];

function svgFor(i, [c1, c2]) {
  const uid = `g${i}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="${uid}r" cx="0.5" cy="0.45" r="0.65">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="300" fill="url(#${uid})"/>
  <rect width="400" height="300" fill="url(#${uid}r)"/>
  <!-- subtle geometric pattern -->
  <g opacity="0.06" stroke="#c9a96a" stroke-width="1" fill="none">
    <path d="M40 40 L80 40 L80 80 L40 80 Z"/>
    <path d="M320 220 L360 220 L360 260 L320 260 Z"/>
    <path d="M320 40 L360 40 L360 80 L320 80 Z"/>
    <path d="M40 220 L80 220 L80 260 L40 260 Z"/>
  </g>
  <!-- plate -->
  <circle cx="200" cy="150" r="92" fill="#ffffff" fill-opacity="0.10"/>
  <circle cx="200" cy="150" r="92" fill="none" stroke="#c9a96a" stroke-width="2" stroke-opacity="0.55"/>
  <circle cx="200" cy="150" r="74" fill="none" stroke="#c9a96a" stroke-width="1" stroke-opacity="0.35"/>
  <circle cx="200" cy="150" r="56" fill="#ffffff" fill-opacity="0.08"/>
  <!-- center ornament -->
  <g stroke="#c9a96a" stroke-width="1.5" fill="none" opacity="0.6">
    <path d="M200 138 L200 162 M188 150 L212 150"/>
  </g>
  <circle cx="200" cy="150" r="4" fill="#c9a96a" opacity="0.7"/>
  <!-- fork (left) -->
  <g stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.5">
    <path d="M118 96 L118 168"/>
    <path d="M108 96 L108 128 M118 96 L118 128 M128 96 L128 128"/>
    <path d="M108 128 L108 140 M118 128 L118 140 M128 128 L128 140"/>
  </g>
  <!-- knife (right) -->
  <g stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.5">
    <path d="M282 96 L282 168"/>
    <path d="M282 96 L282 128"/>
    <path d="M282 128 L282 140"/>
  </g>
  <!-- garnish dots -->
  <g fill="#c9a96a" opacity="0.55">
    <circle cx="160" cy="120" r="2.5"/>
    <circle cx="240" cy="120" r="2.5"/>
    <circle cx="200" cy="108" r="2.5"/>
    <circle cx="200" cy="192" r="2.5"/>
  </g>
</svg>`;
}

for (let i = 0; i < 20; i++) {
  const num = String(i + 1).padStart(2, '0');
  const file = path.join(OUT_DIR, `food-${num}.svg`);
  fs.writeFileSync(file, svgFor(i + 1, PALETTES[i % PALETTES.length]));
}

// Brand logo mark
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#14352b"/>
  <circle cx="32" cy="32" r="18" fill="none" stroke="#c9a96a" stroke-width="2"/>
  <circle cx="32" cy="32" r="12" fill="none" stroke="#c9a96a" stroke-width="1" opacity="0.6"/>
  <path d="M32 24 L32 40 M24 32 L40 32" stroke="#c9a96a" stroke-width="2" stroke-linecap="round"/>
  <circle cx="32" cy="32" r="3" fill="#c9a96a"/>
</svg>`;
fs.writeFileSync(path.join(__dirname, '..', 'images', 'brand', 'logo.svg'), logo);

console.log('Generated 20 food placeholders + logo.');
