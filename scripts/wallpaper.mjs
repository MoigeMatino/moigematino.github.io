// Draws the site's wallpapers as SVG: an abstract "aurora" of soft colour fields and light ribbons,
// in Tokyo Night colours (night) and Tokyo Night Day colours (day), plus a fine film-grain tile that
// the stylesheet lays over either one. Original artwork; nothing random, so every run is identical.
//
//   node scripts/wallpaper.mjs
//
// Writes public/wallpaper-night.svg, public/wallpaper-day.svg and public/grain.svg.

import { writeFileSync } from 'node:fs';

const W = 1600;
const H = 1000;

/** A soft colour field: an ellipse filled with a radial gradient that fades to nothing. */
function field(id, { x, y, rx, ry, rotate = 0, colour, opacity }) {
	return {
		def: `<radialGradient id="${id}"><stop offset="0" stop-color="${colour}" stop-opacity="${opacity}"/><stop offset="0.55" stop-color="${colour}" stop-opacity="${(opacity * 0.45).toFixed(3)}"/><stop offset="1" stop-color="${colour}" stop-opacity="0"/></radialGradient>`,
		shape: `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rotate} ${x} ${y})" fill="url(#${id})"/>`,
	};
}

/**
 * A ribbon of light: a wide, heavily blurred curve, with a thin bright streak along its edge.
 * The blur filters cover the whole canvas (userSpaceOnUse); a filter sized to the curve's own box
 * clips the blur into hard straight edges.
 */
function ribbon({ d, colour, width, opacity, streak, streakOpacity }) {
	return (
		`<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}" filter="url(#soft)"/>` +
		`<path d="${d}" fill="none" stroke="${streak}" stroke-width="1.6" stroke-linecap="round" opacity="${streakOpacity}" filter="url(#hair)" transform="translate(0 -${width * 0.32})"/>`
	);
}

function aurora({ base, fields, ribbons, vignette }) {
	const fs = fields.map((f, i) => field(`f${i}`, f));
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="base" x1="0" y1="0" x2="1" y2="1">${base.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>
<radialGradient id="vignette" cx="50%" cy="45%" r="75%"><stop offset="0.55" stop-color="${vignette.colour}" stop-opacity="0"/><stop offset="1" stop-color="${vignette.colour}" stop-opacity="${vignette.opacity}"/></radialGradient>
<filter id="soft" filterUnits="userSpaceOnUse" x="-300" y="-300" width="${W + 600}" height="${H + 600}"><feGaussianBlur stdDeviation="46"/></filter>
<filter id="hair" filterUnits="userSpaceOnUse" x="-300" y="-300" width="${W + 600}" height="${H + 600}"><feGaussianBlur stdDeviation="1.2"/></filter>
${fs.map((f) => f.def).join('\n')}
</defs>
<rect width="${W}" height="${H}" fill="url(#base)"/>
${fs.map((f) => f.shape).join('\n')}
${ribbons.map(ribbon).join('\n')}
<rect width="${W}" height="${H}" fill="url(#vignette)"/>
</svg>
`;
}

const ribbonPaths = [
	'M -150 640 C 250 520, 520 760, 900 600 S 1450 380, 1800 470',
	'M -150 780 C 300 700, 640 900, 1020 760 S 1500 600, 1800 690',
];

// Night: Tokyo Night. The blue glows are capped so blue headings stay 4.5:1 on the clear glass.
writeFileSync(
	new URL('../public/wallpaper-night.svg', import.meta.url),
	aurora({
		base: [
			[0, '#0c0d14'],
			[0.5, '#14151f'],
			[1, '#1a1b26'],
		],
		fields: [
			{ x: 260, y: 240, rx: 760, ry: 520, rotate: -12, colour: '#3d59a1', opacity: 0.65 },
			{ x: 560, y: 420, rx: 460, ry: 260, rotate: -22, colour: '#7aa2f7', opacity: 0.3 },
			{ x: 1260, y: 260, rx: 560, ry: 360, rotate: 10, colour: '#bb9af7', opacity: 0.42 },
			{ x: 1080, y: 760, rx: 640, ry: 300, rotate: 14, colour: '#9d7cd8', opacity: 0.32 },
			{ x: 720, y: 860, rx: 560, ry: 230, rotate: -8, colour: '#2ac3de', opacity: 0.24 },
			{ x: 1480, y: 920, rx: 340, ry: 220, rotate: 0, colour: '#f7768e', opacity: 0.12 },
		],
		ribbons: [
			{ d: ribbonPaths[0], colour: '#7aa2f7', width: 130, opacity: 0.18, streak: '#c0caf5', streakOpacity: 0.22 },
			{ d: ribbonPaths[1], colour: '#bb9af7', width: 110, opacity: 0.22, streak: '#c0caf5', streakOpacity: 0.14 },
		],
		vignette: { colour: '#07080d', opacity: 0.7 },
	}),
);

// Day: Tokyo Night Day.
writeFileSync(
	new URL('../public/wallpaper-day.svg', import.meta.url),
	aurora({
		base: [
			[0, '#f3f4f9'],
			[0.5, '#e9ebf3'],
			[1, '#e1e2e7'],
		],
		fields: [
			{ x: 260, y: 240, rx: 760, ry: 520, rotate: -12, colour: '#a9bdf0', opacity: 0.75 },
			{ x: 560, y: 420, rx: 460, ry: 260, rotate: -22, colour: '#8fb0f2', opacity: 0.45 },
			{ x: 1260, y: 260, rx: 560, ry: 360, rotate: 10, colour: '#d6c4f6', opacity: 0.7 },
			{ x: 1080, y: 760, rx: 640, ry: 300, rotate: 14, colour: '#c9b8f0', opacity: 0.45 },
			{ x: 720, y: 860, rx: 560, ry: 230, rotate: -8, colour: '#a6e1ec', opacity: 0.5 },
			{ x: 1480, y: 920, rx: 340, ry: 220, rotate: 0, colour: '#f6cfc2', opacity: 0.55 },
		],
		ribbons: [
			{ d: ribbonPaths[0], colour: '#ffffff', width: 130, opacity: 0.55, streak: '#ffffff', streakOpacity: 0.7 },
			{ d: ribbonPaths[1], colour: '#b4c6f2', width: 110, opacity: 0.35, streak: '#ffffff', streakOpacity: 0.5 },
		],
		vignette: { colour: '#c3c8dd', opacity: 0.55 },
	}),
);

// Film grain: a small tile of fine noise, repeated over the wallpaper at low opacity by the stylesheet.
writeFileSync(
	new URL('../public/grain.svg', import.meta.url),
	`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
<rect width="180" height="180" filter="url(#n)"/>
</svg>
`,
);

console.log('wrote public/wallpaper-night.svg, public/wallpaper-day.svg and public/grain.svg');
