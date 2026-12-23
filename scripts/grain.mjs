// Draws the film-grain tile the stylesheet lays over the leaf wallpaper at low opacity: what makes
// it look printed rather than flat. Nothing random, so every run is identical.
//
//   node scripts/grain.mjs
//
// Writes public/grain.svg.

import { writeFileSync } from 'node:fs';

writeFileSync(
	new URL('../public/grain.svg', import.meta.url),
	`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
<rect width="180" height="180" filter="url(#n)"/>
</svg>
`,
);

console.log('wrote public/grain.svg');
