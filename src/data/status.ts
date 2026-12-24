// AGATHA.EXE, the status readout on the home page (#10). Every value is Agatha's own; update them
// here as things change. A value can be plain text, or text with a link.

export type StatusLine = { label: string; value: string; href?: string; hint?: string };

export const STATUS: StatusLine[] = [
	{ label: 'status', value: 'building' },
	{ label: 'current focus', value: 'AI that earns trust' },
	{ label: 'now building', value: 'an AI code reviewer, tested against bugs I plant on purpose', href: '/projects/' },
	{ label: 'learning', value: 'forward deployed engineering: AI on real problems, for real users' },
	{ label: 'favourite tool', value: 'Claude Code' },
	{ label: 'debugger', value: 'whiteboard marker (then the editor)' },
	{ label: 'fuel', value: 'classified.', hint: 'try coffee in the terminal' },
	{ label: 'offline', value: 'baking (carrot cake) · hiking' },
];
