// The terminal in the title bar: type after the prompt's "$" and press Enter.
//
// Optional by design: every page is reachable through the normal links, and nothing here is the
// only way to find something. The input is hidden without JavaScript.
//
// To add a command, add an entry to COMMANDS (shown by "help") or HIDDEN (easter eggs). A command
// gets its arguments and a small toolkit (print, pause, go, ...) and prints lines. A line is plain
// text, or a list of pieces where a piece can be a link.

import { LINKEDIN_URL } from '../consts';

type Piece = string | { text: string; href: string } | { text: string; tone: 'ok' | 'warn' | 'dim' };
type Line = string | Piece[];

type Toolkit = {
	args: string[];
	print: (...lines: Line[]) => void;
	pause: (ms: number) => Promise<void>;
	go: (href: string) => void;
	clear: () => void;
};

type Command = { about: string; run: (t: Toolkit) => void | Promise<void> };

const root = document.documentElement;
const prompt = document.getElementById('prompt');
const input = document.querySelector<HTMLInputElement>('.term-input');
const panel = document.getElementById('term');
const log = panel?.querySelector<HTMLElement>('.term-log');
const closer = panel?.querySelector<HTMLButtonElement>('.term-close');
const posts: Array<{ title: string; href: string }> = JSON.parse(panel?.dataset.posts || '[]');

const link = (text: string, href: string): Piece => ({ text, href });
const dim = (text: string): Piece => ({ text, tone: 'dim' });
const ok = (text: string): Piece => ({ text, tone: 'ok' });

// ---- Places you can cd into --------------------------------------------------------------------

const PLACES: Record<string, string> = {
	'~': '/',
	writing: '/#writing',
	projects: '/projects/',
	about: '/about/',
};

/** "cd projects", "cd ~/about/", "cd ..": where it leads, or undefined. */
function resolve(target = '~'): string | undefined {
	const t = target.replace(/^(\.\.\/|~\/)+/, '').replace(/\/+$/, '') || '~';
	if (t === '..') return location.pathname.startsWith('/blog/') ? PLACES.writing : '/';
	if (t === '/' || t === '.') return t === '/' ? '/' : location.pathname;
	return PLACES[t];
}

// ---- Commands ----------------------------------------------------------------------------------

const COMMANDS: Record<string, Command> = {
	help: {
		about: 'what you can type here',
		run: ({ print }) => {
			const width = Math.max(...Object.keys(COMMANDS).map((name) => USAGE[name]?.length ?? name.length));
			print(
				...Object.entries(COMMANDS).map(([name, c]): Line => [(USAGE[name] ?? name).padEnd(width + 3), dim(c.about)]),
				'',
				dim('↑ and ↓ for history, Tab to complete, Esc to close. There are a few hidden ones, too.'),
			);
		},
	},
	whoami: {
		about: 'who I am, briefly',
		run: ({ print }) =>
			print(
				'Agatha Makori, software engineer.',
				'Mostly Python, backend systems and APIs. Increasingly, AI that people can rely on: answers that show where they came from, and say "I don\'t know" when they should.',
				['More: ', link('about/', '/about/'), ' · ', link('projects/', '/projects/')],
			),
	},
	stack: {
		about: 'what I work with',
		run: ({ print }) => {
			const rows: Array<[string, string]> = [
				['languages', 'Python, Go, JavaScript'],
				['python', 'Django, FastAPI, Flask, Celery, pytest'],
				['data', 'PostgreSQL, Redis, MongoDB, SQL Server'],
				['apis', 'REST clients, OAuth2, webhooks, contract testing'],
				['ai', 'Claude API, retrieval (RAG), evaluation'],
				['tooling', 'Docker, GitHub Actions, GitLab CI, Sentry, Grafana'],
				['cloud', 'AWS (EC2, S3, CloudFront)'],
			];
			print(...rows.map(([k, v]): Line => [dim(k.padEnd(11)), v]));
		},
	},
	ls: {
		about: 'list folders, or the articles in writing/',
		run: ({ args, print }) => {
			const where = (args[0] ?? '').replace(/^~\//, '').replace(/\/+$/, '');
			if (where === 'writing') {
				if (!posts.length) return print(dim('(empty)'));
				return print(...posts.map((p): Line => [link(p.title, p.href)]));
			}
			if (where in PLACES && where !== '~') return print([link(`${where}/`, PLACES[where])]);
			if (where && where !== '~' && where !== '.') return print(`ls: ${args[0]}: no such file or directory`);
			print([link('writing/', PLACES.writing), '  ', link('projects/', PLACES.projects), '  ', link('about/', PLACES.about)]);
		},
	},
	cd: {
		about: 'go to a folder: writing, projects, about, ~ or ..',
		run: ({ args, print, go }) => {
			const href = resolve(args[0]);
			if (!href) return print(`cd: no such file or directory: ${args[0]}`);
			go(href);
		},
	},
	uptime: {
		about: 'how long this has been running',
		run: ({ print }) => {
			const start = new Date(2019, 10); // November 2019: the first engineering job
			const months = (new Date().getFullYear() - start.getFullYear()) * 12 + new Date().getMonth() - start.getMonth();
			const years = Math.floor(months / 12);
			const rest = months % 12;
			print(
				`up ${years} years${rest ? `, ${rest} month${rest === 1 ? '' : 's'}` : ''}, writing software professionally since November 2019`,
				[dim('load average: '), 'curiosity 0.98, coffee 0.71, open tabs 1.42'],
			);
		},
	},
	coffee: {
		about: 'worth a try',
		run: async ({ print, pause }) => {
			print('Brewing...');
			await pause(700);
			print('Error: caffeine dependency not satisfied.', [dim('Suggestion: retry with coffee.')]);
		},
	},
	'sudo hire agatha': {
		about: 'run the hiring checks',
		run: async ({ print, pause }) => {
			print('Checking requirements...');
			await pause(450);
			for (const check of [
				'Python and backend engineering',
				'APIs and third-party integrations',
				'Production debugging',
				'Database and systems thinking',
				'Applied AI experimentation',
				'Comfortable with complicated problems',
			]) {
				print([ok('[✓]'), ` ${check}`]);
				await pause(220);
			}
			await pause(200);
			print('', 'All checks passed.', ['Suggestion: let\'s talk. ', link('LinkedIn', LINKEDIN_URL), ' · ', link('projects/', '/projects/')]);
		},
	},
	theme: {
		about: 'switch colours: theme --dark or theme --light',
		run: ({ args, print }) => {
			const want = args[0]?.replace(/^-+/, '');
			if (want !== 'dark' && want !== 'light') return print('usage: theme --dark | theme --light');
			const isDark = root.classList.contains('dark');
			if ((want === 'dark') !== isDark) document.querySelector<HTMLButtonElement>('[data-control="theme"]')?.click();
			print(`theme: ${want}`);
		},
	},
	clear: { about: 'clear this and close it', run: ({ clear }) => clear() },
	exit: {
		about: 'log out (well, minimise)',
		run: async ({ print, pause }) => {
			print('logout');
			await pause(250);
			close();
			document.querySelector<HTMLButtonElement>('[data-control="minimise"]')?.click();
		},
	},
};

/** How a command is written in "help", when it takes something. */
const USAGE: Record<string, string> = { cd: 'cd <folder>', ls: 'ls [writing]', theme: 'theme --dark' };

// Not in "help": for the curious.
const HIDDEN: Record<string, Command> = {
	rustle: {
		about: '',
		run: ({ print }) => {
			const r = prompt?.getBoundingClientRect();
			print('🍃');
			window.dispatchEvent(
				new CustomEvent('window-whoosh', { detail: { x: r ? r.left + r.width / 2 : 0, y: r?.bottom ?? 0, restoring: true } }),
			);
		},
	},
	'sudo rm -rf /': { about: '', run: ({ print }) => print('Nice try. The leaves are load-bearing.') },
	sudo: { about: '', run: ({ print }) => print('agatha is not in the sudoers file. This incident will be reported.') },
	'hire agatha': { about: '', run: ({ print }) => print('Permission denied. Try: sudo hire agatha') },
	vim: { about: '', run: ({ print }) => print("You're in vim now. Just kidding: :q") },
	hello: { about: '', run: ({ print }) => print('Hi! Type help to see what I can do.') },
	pwd: { about: '', run: ({ print }) => print(`/home/agatha${location.pathname.replace(/\/$/, '')}`) },
	projects: { about: '', run: ({ go }) => go(PLACES.projects) },
	writing: { about: '', run: ({ go }) => go(PLACES.writing) },
	about: { about: '', run: ({ go }) => go(PLACES.about) },
	'make coffee': { about: '', run: (t) => COMMANDS.coffee.run(t) },
};
HIDDEN.hi = HIDDEN.hello;

/** The command a line means: the longest known command it starts with ("sudo hire agatha" before "sudo"). */
function find(line: string): { name: string; command: Command; args: string[] } | undefined {
	const all = { ...COMMANDS, ...HIDDEN };
	const names = Object.keys(all).sort((a, b) => b.length - a.length);
	const lower = line.toLowerCase();
	const name = names.find((n) => lower === n || lower.startsWith(`${n} `));
	if (!name) return undefined;
	return { name, command: all[name], args: line.slice(name.length).trim().split(/\s+/).filter(Boolean) };
}

/** The closest visible command, for "did you mean". */
function closest(word: string): string | undefined {
	const distance = (a: string, b: string) => {
		const row = Array.from({ length: b.length + 1 }, (_, i) => i);
		for (let i = 1; i <= a.length; i++) {
			let prev = row[0];
			row[0] = i;
			for (let j = 1; j <= b.length; j++) {
				const keep = row[j];
				row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
				prev = keep;
			}
		}
		return row[b.length];
	};
	const scored = Object.keys(COMMANDS)
		.filter((n) => !n.includes(' '))
		.map((n) => [n, distance(word, n)] as const)
		.sort((a, b) => a[1] - b[1]);
	return scored[0] && scored[0][1] <= 2 ? scored[0][0] : undefined;
}

// ---- Output ------------------------------------------------------------------------------------

function render(line: Line): HTMLElement {
	const row = document.createElement('div');
	row.className = 'term-line';
	for (const piece of typeof line === 'string' ? [line] : line) {
		if (typeof piece === 'string') row.append(piece);
		else if ('href' in piece) {
			const a = document.createElement('a');
			a.href = piece.href;
			a.textContent = piece.text;
			row.append(a);
		} else {
			const span = document.createElement('span');
			span.className = `term-${piece.tone}`;
			span.textContent = piece.text;
			row.append(span);
		}
	}
	if (!row.textContent) row.innerHTML = '&nbsp;';
	return row;
}

function print(...lines: Line[]) {
	if (!log || !panel) return;
	panel.hidden = false;
	for (const line of lines) log.append(render(line));
	log.scrollTop = log.scrollHeight;
}

function close() {
	if (!log || !panel) return;
	log.replaceChildren();
	panel.hidden = true;
}

/** The line typed, echoed as the terminal would show it. */
function echo(text: string) {
	const where = location.pathname.startsWith('/blog/')
		? '~/writing'
		: (Object.entries(PLACES).find(([, href]) => href === location.pathname && href !== '/')?.[0] ?? '');
	print([{ text: 'agatha@makori', tone: 'warn' }, `:${where && where !== '~' ? `~/${where}` : '~'}$ ${text}`]);
}

// ---- History -----------------------------------------------------------------------------------

const HISTORY_KEY = 'termHistory';
let history: string[] = [];
try {
	history = JSON.parse(sessionStorage.getItem(HISTORY_KEY) || '[]');
} catch {
	history = [];
}
let back = history.length; // where ↑ and ↓ are in the history

function remember(line: string) {
	if (history[history.length - 1] !== line) history.push(line);
	history = history.slice(-50);
	back = history.length;
	try {
		sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history));
	} catch {
		// History then lasts for this page only.
	}
}

// ---- Running a line ----------------------------------------------------------------------------

let busy = false;

async function run(raw: string) {
	const line = raw.trim().replace(/\s+/g, ' ');
	echo(raw.trim());
	if (!line) return;
	remember(line);
	const found = find(line);
	if (!found) {
		const word = line.split(' ')[0];
		const guess = closest(word.toLowerCase());
		print(`command not found: ${word}`, [dim(guess ? `Did you mean ${guess}? ` : ''), dim('Type help for the list.')]);
		return;
	}
	busy = true;
	try {
		await found.command.run({
			args: found.args,
			print,
			pause: (ms) => new Promise((r) => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms)),
			// The next page's prompt types the "cd" itself, so this only has to go there.
			go: (href) => {
				close();
				location.href = href;
			},
			clear: close,
		});
	} finally {
		busy = false;
	}
}

// ---- Wiring ------------------------------------------------------------------------------------

function fit() {
	if (input) input.style.width = `${input.value.length + 0.5}ch`;
}

if (prompt && input && panel && log) {
	input.hidden = false;
	prompt.classList.add('is-ready');
	fit();

	// Clicking anywhere on the prompt that isn't a link puts you at the "$".
	prompt.addEventListener('click', (e) => {
		if (!(e.target as Element).closest('a')) input.focus();
	});

	// "/" anywhere focuses the terminal, unless you're already typing somewhere.
	document.addEventListener('keydown', (e) => {
		if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
		const t = e.target as HTMLElement;
		if (t.closest('input, textarea, select, [contenteditable="true"]')) return;
		e.preventDefault();
		input.focus();
	});

	// A first hint, the first time the terminal is opened in a visit.
	input.addEventListener('focus', () => {
		let hinted = false;
		try {
			hinted = sessionStorage.getItem('termHinted') === '1';
			sessionStorage.setItem('termHinted', '1');
		} catch {
			hinted = true;
		}
		if (!hinted && !log.childElementCount) print(dim('Type a command and press Enter. Try help.'));
	});

	input.addEventListener('input', fit);

	input.addEventListener('keydown', (e) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			if (busy) return;
			const value = input.value;
			input.value = '';
			fit();
			run(value);
		} else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
			if (!history.length) return;
			e.preventDefault();
			back = Math.max(0, Math.min(history.length, back + (e.key === 'ArrowUp' ? -1 : 1)));
			input.value = history[back] ?? '';
			fit();
			input.setSelectionRange(input.value.length, input.value.length);
		} else if (e.key === 'Tab' && input.value.trim()) {
			// Complete a command name when only one fits; otherwise list the options.
			const typed = input.value.trimStart();
			const options = Object.keys(COMMANDS).filter((n) => n.startsWith(typed) && n !== typed);
			if (!options.length) return;
			e.preventDefault();
			if (options.length === 1) {
				input.value = options[0] + (USAGE[options[0]] ? ' ' : '');
				fit();
			} else print(options.join('  '));
		} else if (e.key === 'Escape') {
			e.stopPropagation();
			if (input.value) {
				input.value = '';
				fit();
			} else {
				close();
				input.blur();
			}
		}
	});

	closer?.addEventListener('click', () => {
		close();
		input.focus();
	});
}
