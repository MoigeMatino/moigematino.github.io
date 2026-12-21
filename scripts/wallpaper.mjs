// Draws the site's two wallpapers as SVG: a city at night in Tokyo Night colours, and the same
// city at dawn in Tokyo Night Day colours. Original artwork, generated from a fixed seed so the
// output is the same every run.
//
//   node scripts/wallpaper.mjs
//
// Writes public/wallpaper-night.svg and public/wallpaper-day.svg.

import { writeFileSync } from 'node:fs';

const W = 1600;
const H = 1000;

// A small seeded random number generator (mulberry32), so every run draws the same city.
function rng(seed) {
	let a = seed;
	return () => {
		a |= 0;
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function skyline(rand, { baseY, minH, maxH, minW, maxW, fill, windows }) {
	const parts = [];
	let x = -20;
	while (x < W + 20) {
		const w = minW + rand() * (maxW - minW);
		const h = minH + rand() * (maxH - minH);
		const y = baseY - h;
		parts.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(w + 1).toFixed(1)}" height="${(H - y).toFixed(1)}" fill="${fill}"/>`);
		// An occasional antenna on the taller buildings.
		if (h > maxH * 0.8 && rand() < 0.5) {
			const ax = x + w / 2;
			parts.push(`<rect x="${(ax - 1).toFixed(1)}" y="${(y - 28).toFixed(1)}" width="2" height="28" fill="${fill}"/>`);
			if (windows) parts.push(`<circle cx="${ax.toFixed(1)}" cy="${(y - 30).toFixed(1)}" r="2.2" fill="#f7768e" opacity="0.85"/>`);
		}
		if (windows) {
			for (let wy = y + 12; wy < baseY - 8; wy += 14) {
				for (let wx = x + 6; wx < x + w - 8; wx += 11) {
					if (rand() < windows.chance) {
						const colour = windows.colours[Math.floor(rand() * windows.colours.length)];
						const op = (0.35 + rand() * 0.5).toFixed(2);
						parts.push(`<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="4" height="6" fill="${colour}" opacity="${op}"/>`);
					}
				}
			}
		}
		x += w + rand() * 6;
	}
	return parts.join('');
}

function glow(id, cx, cy, r, colour, opacity) {
	return {
		def: `<radialGradient id="${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${colour}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${colour}" stop-opacity="0"/></radialGradient>`,
		shape: `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.75}" fill="url(#${id})"/>`,
	};
}

function svg({ sky, glows, stars, far, near, ground }) {
	const defs = [
		`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${sky
			.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
			.join('')}</linearGradient>`,
		...glows.map((g) => g.def),
	];
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">
<defs>${defs.join('')}</defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
${glows.map((g) => g.shape).join('')}
${stars}
${far}
${near}
<rect y="${H - 30}" width="${W}" height="30" fill="${ground}"/>
</svg>
`;
}

// Night: Tokyo Night colours.
{
	const rand = rng(20261221);
	let stars = '';
	for (let i = 0; i < 140; i++) {
		const x = rand() * W;
		const y = rand() * H * 0.55;
		const r = (0.4 + rand() * 1.1).toFixed(2);
		stars += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#c0caf5" opacity="${(0.2 + rand() * 0.6).toFixed(2)}"/>`;
	}
	writeFileSync(
		new URL('../public/wallpaper-night.svg', import.meta.url),
		svg({
			sky: [
				[0, '#0d0e17'],
				[0.55, '#1a1b26'],
				[1, '#24283b'],
			],
			glows: [
				glow('g1', 260, 300, 520, '#7aa2f7', 0.45),
				glow('g2', 1350, 220, 480, '#bb9af7', 0.4),
				glow('g3', 820, 760, 620, '#2ac3de', 0.22),
				glow('g4', 1180, 820, 420, '#f7768e', 0.14),
			],
			stars,
			far: skyline(rand, { baseY: H - 30, minH: 140, maxH: 330, minW: 40, maxW: 110, fill: '#1f2335', windows: null }),
			near: skyline(rand, {
				baseY: H - 30,
				minH: 60,
				maxH: 230,
				minW: 50,
				maxW: 140,
				fill: '#13141c',
				windows: { chance: 0.13, colours: ['#e0af68', '#7dcfff', '#bb9af7', '#e0af68'] },
			}),
			ground: '#101118',
		}),
	);
}

// Day: the same city at dawn, Tokyo Night Day colours.
{
	const rand = rng(20261221);
	for (let i = 0; i < 140 * 4; i++) rand(); // keep the skyline matching the night one
	writeFileSync(
		new URL('../public/wallpaper-day.svg', import.meta.url),
		svg({
			sky: [
				[0, '#b8c1e6'],
				[0.5, '#dfe1ec'],
				[1, '#f1e4ea'],
			],
			glows: [
				glow('g1', 300, 260, 520, '#ffffff', 0.8),
				glow('g2', 1300, 700, 520, '#f7c6a8', 0.55),
				glow('g3', 900, 300, 600, '#c9b6e8', 0.45),
			],
			stars: '',
			far: skyline(rand, { baseY: H - 30, minH: 140, maxH: 330, minW: 40, maxW: 110, fill: '#c3c8dd', windows: null }),
			near: skyline(rand, { baseY: H - 30, minH: 60, maxH: 230, minW: 50, maxW: 140, fill: '#a8aecb', windows: null }),
			ground: '#9aa3c7',
		}),
	);
}

console.log('wrote public/wallpaper-night.svg and public/wallpaper-day.svg');
