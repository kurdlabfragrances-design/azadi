// Chef's hat logo with crossed spoon & fork for مطعم ئازادى 2
const fs = require('fs');
const path = require('path');

const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="hatGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#faf5ee"/>
      <stop offset="100%" stop-color="#e8ddd0"/>
    </linearGradient>
    <linearGradient id="bandGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#c19a5b"/>
      <stop offset="100%" stop-color="#a87f45"/>
    </linearGradient>
  </defs>
  <!-- Background circle -->
  <rect width="64" height="64" rx="14" fill="#14352b"/>
  
  <!-- Chef's hat -->
  <g transform="translate(32, 28)">
    <!-- Hat top - puffy part -->
    <ellipse cx="0" cy="-6" rx="12" ry="8" fill="url(#hatGrad)"/>
    <ellipse cx="-7" cy="-8" rx="7" ry="5" fill="url(#hatGrad)"/>
    <ellipse cx="7" cy="-8" rx="7" ry="5" fill="url(#hatGrad)"/>
    <ellipse cx="0" cy="-10" rx="6" ry="4" fill="url(#hatGrad)"/>
    <!-- Hat band -->
    <rect x="-13" y="2" width="26" height="5" rx="1" fill="url(#bandGrad)"/>
    <!-- Hat base -->
    <rect x="-13" y="6" width="26" height="4" rx="1" fill="url(#hatGrad)"/>
  </g>
  
  <!-- Crossed spoon and fork below hat -->
  <g transform="translate(32, 44)">
    <!-- Spoon (left) -->
    <g transform="rotate(-45)">
      <ellipse cx="0" cy="-7" rx="3" ry="4" fill="#faf5ee"/>
      <rect x="-0.8" y="-3" width="1.6" height="11" fill="#faf5ee"/>
    </g>
    <!-- Fork (right) -->
    <g transform="rotate(45)">
      <rect x="-0.8" y="-7" width="1.6" height="11" fill="#faf5ee"/>
      <rect x="-2.5" y="-7" width="1" height="4" fill="#faf5ee"/>
      <rect x="-0.5" y="-7" width="1" height="4" fill="#faf5ee"/>
      <rect x="1.5" y="-7" width="1" height="4" fill="#faf5ee"/>
    </g>
  </g>
</svg>`;

fs.writeFileSync(path.join(__dirname, '..', 'images', 'brand', 'logo.svg'), logo);
console.log('Logo updated: chef hat with crossed spoon & fork');
