// The terminal in the title bar: type after the prompt's "$" and press Enter.
//
// Optional by design: every page is reachable through the normal links, and nothing here is the
// only way to find something. The input is hidden without JavaScript.
//
// The trail: seven commands that tell a short story. Each answer ends with a line of story and the
// next command to try, which can be clicked (for phones) or typed. The prompt also suggests the
// next command in faded text, as the fish shell does: Tab or → takes it, Enter on an empty line
// runs it. Progress lasts for the visit.
//
// To add a command, add an entry to COMMANDS (shown by "help") or HIDDEN (easter eggs). A command
// gets its arguments and a small toolkit (print, pause, go, ask) and prints lines. A line is plain
// text, or a list of pieces where a piece can be a link or a command to run.

import { GITHUB_URL, LINKEDIN_URL } from '../consts';
import { groups } from '../data/projects';

type Piece =
	| string
	| { text: string; href: string }
	| { text: string; tone: 'ok' | 'warn' | 'dim' }
	| { run: string };
type Line = Piece | Piece[]; // one piece (often a string), or several on one line

type Toolkit = {
	args: string[];
	print: (...lines: Line[]) => HTMLElement | undefined;
	pause: (ms: number) => Promise<void>;
	go: (href: string) => void;
	clear: () => void;
	/** Wait for the next line typed, as a shell's "[Y/n]" does. */
	ask: (hint: string) => Promise<string>;
};

type Command = { about: string; run: (t: Toolkit) => void | Promise<void> };

const root = document.documentElement;
const prompt = document.getElementById('prompt');
const input = document.querySelector<HTMLInputElement>('.term-input');
const ghost = document.querySelector<HTMLElement>('.term-ghost');
const panel = document.getElementById('term');
const log = panel?.querySelector<HTMLElement>('.term-log');
const closer = panel?.querySelector<HTMLButtonElement>('.term-close');
const posts: Array<{ title: string; href: string }> = JSON.parse(panel?.dataset.posts || '[]');

const link = (text: string, href: string): Piece => ({ text, href });
const dim = (text: string): Piece => ({ text, tone: 'dim' });
const ok = (text: string): Piece => ({ text, tone: 'ok' });
const runs = (command: string): Piece => ({ run: command });

const quiet = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function stored<T>(key: string, fallback: T): T {
	try {
		return JSON.parse(sessionStorage.getItem(key) ?? '') as T;
	} catch {
		return fallback;
	}
}
function store(key: string, value: unknown) {
	try {
		sessionStorage.setItem(key, JSON.stringify(value));
	} catch {
		// Storage can be blocked; then it lasts for this page only.
	}
}

// ---- The trail ---------------------------------------------------------------------------------

/** The story, in order. Each entry is the line that leads to that command. */
const TRAIL: Array<[command: string, lead: string]> = [
	['whoami', "Start at the beginning: who's behind this prompt?"],
	['stack', 'Every engineer has a toolbox. Open mine:'],
	['projects', 'Tools only matter for what they build. See what I built:'],
	['ls writing', 'Building teaches me things, and I write them down. List the articles:'],
	['uptime', "That's the what. Now the how long:"],
	['coffee', 'Seven years of this runs on something. Refuel:'],
	['sudo hire agatha', 'Fully caffeinated. One command left, the one this trail leads to. It needs sudo:'],
];

let done: string[] = stored('termTrail', []);
let started: boolean = stored('termStarted', false); // typed or clicked anything yet

function next(): string | undefined {
	return TRAIL.find(([c]) => !done.includes(c))?.[0];
}

/** The line that points to the next chapter, or the ending. */
function nudge(): Line {
	const n = next();
	if (!n) {
		return [
			dim(`[${TRAIL.length}/${TRAIL.length}] `),
			"That's the whole trail. A few commands are still hidden; ",
			runs('rustle'),
			' is a good place to start.',
		];
	}
	const lead = TRAIL.find(([c]) => c === n)?.[1] ?? '';
	return [dim(`[${done.length + 1}/${TRAIL.length}] `), `${lead} `, runs(n)];
}

function complete(chapter: string) {
	if (!TRAIL.some(([c]) => c === chapter) || done.includes(chapter)) return false;
	done = [...done, chapter];
	store('termTrail', done);
	return true;
}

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

const STATUS_TONE: Record<string, 'ok' | 'warn' | 'dim'> = {
	merged: 'ok',
	deployed: 'ok',
	'in review': 'warn',
	building: 'warn',
	'revamp next': 'warn',
};

const COMMANDS: Record<string, Command> = {
	help: {
		about: 'what you can type here',
		run: ({ print }) => {
			const width = Math.max(...Object.keys(COMMANDS).map((name) => USAGE[name]?.length ?? name.length));
			print(
				...Object.entries(COMMANDS).map(([name, c]): Line => [(USAGE[name] ?? name).padEnd(width + 3), dim(c.about)]),
				'',
				dim('↑ and ↓ for history, Tab to complete, Esc to close. A few commands are hidden.'),
			);
		},
	},
	whoami: {
		about: 'who I am, briefly',
		run: ({ print }) =>
			print(
				'Agatha Makori, software engineer, in Kenya.',
				'Mostly Python, backend systems and APIs. Increasingly, AI that people can rely on: answers that show where they came from, and say "I don\'t know" when they should.',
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
	projects: {
		about: 'what I built and fixed',
		run: ({ print }) => {
			for (const group of groups.filter((g) => g.title !== 'More projects' && g.title !== 'In progress')) {
				print(dim(`# ${group.title.toLowerCase()}`));
				for (const p of group.projects) {
					const status: Piece[] = p.status ? [{ text: `● ${p.status}`, tone: STATUS_TONE[p.status] ?? 'dim' }] : [];
					print([`  ${p.name} `, ...status]);
				}
			}
			const more = groups.find((g) => g.title === 'More projects')?.projects.length ?? 0;
			print(dim('# more'), `  ${more} earlier projects, each getting a revamp.`, ['Details: ', link('projects/', PLACES.projects)]);
		},
	},
	ls: {
		about: 'list folders, or the articles in writing/',
		run: (t) => {
			const { args, print } = t;
			const where = (args[0] ?? '').replace(/^~\//, '').replace(/\/+$/, '');
			if (where === 'writing') {
				if (!posts.length) return void print(dim('(empty)'));
				return void print(...posts.map((p): Line => [link(p.title, p.href)]));
			}
			if (where === 'projects') return COMMANDS.projects.run(t);
			if (where in PLACES && where !== '~') return void print([link(`${where}/`, PLACES[where])]);
			if (where && where !== '~' && where !== '.') return void print(`ls: ${args[0]}: no such file or directory`);
			print([link('writing/', PLACES.writing), '  ', link('projects/', PLACES.projects), '  ', link('about/', PLACES.about)]);
		},
	},
	cd: {
		about: 'go to a folder: writing, projects, about, ~ or ..',
		run: ({ args, print, go }) => {
			const href = resolve(args[0]);
			if (!href) return void print(`cd: no such file or directory: ${args[0]}`);
			go(href);
		},
	},
	uptime: {
		about: 'how long this has been running',
		run: ({ print }) => {
			const start = new Date(2019, 10); // November 2019: the first engineering job, from the CV
			const now = new Date();
			const months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
			const years = Math.floor(months / 12);
			const rest = months % 12;
			print(
				`up ${years} years${rest ? `, ${rest} month${rest === 1 ? '' : 's'}` : ''}: writing software professionally since November 2019.`,
				[dim('load average: '), 'curiosity 0.98, coffee 0.71, open tabs 1.42'],
			);
		},
	},
	coffee: {
		about: 'brew a cup',
		run: async ({ print, pause }) => {
			const cups = stored<number>('termCups', 0) + 1;
			store('termCups', cups);
			const bar = print('☕ brewing [          ]');
			for (let filled = 1; filled <= 10; filled++) {
				await pause(70);
				if (bar) bar.textContent = `☕ brewing [${'#'.repeat(filled)}${' '.repeat(10 - filled)}]`;
			}
			const said: Record<number, string> = {
				1: 'Cup #1 served. Focus +20%, typos −20%.',
				2: 'Cup #2. Debugging at full speed.',
				3: 'Cup #3. Hands slightly shaking. Maybe switch to water?',
			};
			print(said[cups] ?? `Cup #${cups}. The coffee machine has filed a complaint.`);
		},
	},
	'sudo hire agatha': {
		about: 'run the hiring checks',
		run: async ({ print, pause, ask }) => {
			print('[sudo] checking requirements...');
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
			print('', 'All checks passed.', 'Open LinkedIn in a new tab to say hello? [Y/n]');
			const answer = (await ask('y')).trim().toLowerCase();
			if (answer === '' || answer.startsWith('y')) {
				// Opened from the Enter (or click) that answered, so browsers allow it.
				const tab = window.open(LINKEDIN_URL, '_blank');
				if (tab) {
					tab.opener = null;
					print('Opened LinkedIn in a new tab. Talk soon!');
				} else print(['Your browser blocked the new tab. Here is the link: ', link('LinkedIn', LINKEDIN_URL)]);
			} else {
				print(["No problem. When you're ready: ", link('LinkedIn', LINKEDIN_URL), ' · ', link('GitHub', GITHUB_URL)]);
			}
		},
	},
	theme: {
		about: 'switch colours: theme --dark or theme --light',
		run: ({ args, print }) => {
			const want = args[0]?.replace(/^-+/, '');
			if (want !== 'dark' && want !== 'light') return void print('usage: theme --dark | theme --light');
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
	'sudo rm -rf /': { about: '', run: ({ print }) => void print('Nice try. The leaves are load-bearing.') },
	sudo: { about: '', run: ({ print }) => void print('agatha is not in the sudoers file. This incident will be reported.') },
	'hire agatha': { about: '', run: ({ print }) => void print(['Permission denied. Try: ', runs('sudo hire agatha')]) },
	vim: { about: '', run: ({ print }) => void print("You're in vim now. Just kidding: :q") },
	hello: { about: '', run: ({ print }) => void print(['Hi! Type ', runs('help'), ' to see what I can do.']) },
	pwd: { about: '', run: ({ print }) => void print(`/home/agatha${location.pathname.replace(/\/$/, '')}`) },
	writing: { about: '', run: (t) => COMMANDS.ls.run({ ...t, args: ['writing'] }) },
	about: { about: '', run: ({ go }) => go(PLACES.about) },
	'make coffee': { about: '', run: (t) => COMMANDS.coffee.run(t) },
};
HIDDEN.hi = HIDDEN.hello;

/** Which trail chapter a command counts as. */
function chapter(name: string, args: string[]): string {
	const folder = args[0]?.replace(/^~\//, '').replace(/\/+$/, '');
	if (name === 'ls' && folder === 'writing') return 'ls writing';
	if (name === 'ls' && folder === 'projects') return 'projects';
	if (name === 'writing') return 'ls writing';
	if (name === 'make coffee') return 'coffee';
	return name;
}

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
	for (const piece of Array.isArray(line) ? line : [line]) {
		if (typeof piece === 'string') row.append(piece);
		else if ('run' in piece) {
			// A command you can click instead of typing (handy on phones).
			const button = document.createElement('button');
			button.type = 'button';
			button.className = 'term-run';
			button.textContent = piece.run;
			button.title = `Run ${piece.run}`;
			button.addEventListener('click', () => typeAndRun(piece.run));
			row.append(button);
		} else if ('href' in piece) {
			const a = document.createElement('a');
			a.href = piece.href;
			a.textContent = piece.text;
			// Other sites open in a new tab, so this site (and the terminal) stays where it was.
			if (/^https?:/.test(piece.href)) {
				a.target = '_blank';
				a.rel = 'noopener';
			}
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

function print(...lines: Line[]): HTMLElement | undefined {
	if (!log || !panel) return undefined;
	panel.hidden = false;
	let last: HTMLElement | undefined;
	for (const line of lines) {
		last = render(line);
		log.append(last);
	}
	log.scrollTop = log.scrollHeight;
	return last;
}

function close() {
	if (!log || !panel) return;
	log.replaceChildren();
	panel.hidden = true;
}

/** The line typed, echoed as the terminal would show it. */
function echo(text: string) {
	const where = location.pathname.startsWith('/blog/')
		? 'writing'
		: (Object.entries(PLACES).find(([, href]) => href === location.pathname && href !== '/')?.[0] ?? '');
	print([{ text: 'agatha@makori', tone: 'warn' }, `:~${where ? `/${where}` : ''}$ ${text}`]);
}

// ---- History -----------------------------------------------------------------------------------

let history: string[] = stored('termHistory', []);
let back = history.length; // where ↑ and ↓ are in the history

function remember(line: string) {
	if (history[history.length - 1] !== line) history.push(line);
	history = history.slice(-50);
	back = history.length;
	store('termHistory', history);
}

// ---- The suggestion after the cursor -----------------------------------------------------------

/** What a question is waiting for, if one is: "[Y/n]" and the like. */
let answering: { hint: string; resolve: (line: string) => void } | undefined;

function suggestion(): string {
	if (answering) return answering.hint;
	if (!done.length && !stored('termHelped', false)) return 'help';
	return next() ?? '';
}

function fit() {
	if (!input || !ghost) return;
	input.style.width = `${input.value.length + 0.5}ch`;
	const s = suggestion();
	const typed = input.value.toLowerCase();
	ghost.textContent = s && s.startsWith(typed) ? s.slice(typed.length) : '';
	prompt?.classList.toggle('is-new', !started);
	input.setAttribute('aria-label', `Terminal: type a command and press Enter.${s ? ` Suggested: ${s}.` : ''}`);
}

function accept(): boolean {
	if (!input || !ghost?.textContent) return false;
	input.value += ghost.textContent;
	fit();
	input.setSelectionRange(input.value.length, input.value.length);
	return true;
}

// ---- Running a line ----------------------------------------------------------------------------

let busy = false;

function begin() {
	if (started) return;
	started = true;
	store('termStarted', true);
	fit();
}

async function run(raw: string) {
	begin();
	const line = raw.trim().replace(/\s+/g, ' ');

	if (answering) {
		const { resolve, hint: resolveHint } = answering;
		answering = undefined;
		print(`> ${line || resolveHint || ''}`);
		fit();
		resolve(line);
		return;
	}

	echo(line);
	if (!line) return fit();
	remember(line);
	const found = find(line);
	if (!found) {
		const word = line.split(' ')[0];
		const guess = closest(word.toLowerCase());
		print([`command not found: ${word}. `, ...(guess ? ['Did you mean ', runs(guess), '? '] : []), dim('Type help for the list.')]);
		return;
	}

	busy = true;
	try {
		await found.command.run({
			args: found.args,
			print,
			pause: (ms) => new Promise((r) => setTimeout(r, quiet() ? 0 : ms)),
			// The next page's prompt types the "cd" itself, so this only has to go there.
			go: (href) => {
				close();
				location.href = href;
			},
			clear: close,
			ask: (hint) =>
				new Promise<string>((resolve) => {
					answering = { hint, resolve };
					fit();
				}),
		});
	} finally {
		busy = false;
	}

	// The story: after help or a chapter, say what comes next.
	const name = chapter(found.name, found.args);
	if (name === 'help') {
		store('termHelped', true);
		if (!done.length) print('', 'New here? Follow the trail: each answer ends with what to type next. Or click it.');
		print('', nudge());
	} else if (complete(name)) {
		print('', nudge());
	}
	fit();
}

/** Type a command into the prompt, letter by letter, then run it: for the clickable commands. */
async function typeAndRun(command: string) {
	if (!input || busy) return;
	busy = true;
	input.value = '';
	for (const letter of command) {
		input.value += letter;
		fit();
		await new Promise((r) => setTimeout(r, quiet() ? 0 : 35));
	}
	await new Promise((r) => setTimeout(r, quiet() ? 0 : 120));
	input.value = '';
	busy = false;
	await run(command);
}

// ---- Wiring ------------------------------------------------------------------------------------

if (prompt && input && ghost && panel && log) {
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

	input.addEventListener('focus', begin);
	input.addEventListener('input', fit);

	input.addEventListener('keydown', (e) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			if (busy && !answering) return;
			// An empty line runs the suggestion: it's on screen, so it's what Enter seems to mean.
			const value = input.value || (answering ? '' : suggestion());
			input.value = '';
			fit();
			run(value);
		} else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
			if (!history.length || answering) return;
			e.preventDefault();
			back = Math.max(0, Math.min(history.length, back + (e.key === 'ArrowUp' ? -1 : 1)));
			input.value = history[back] ?? '';
			fit();
			input.setSelectionRange(input.value.length, input.value.length);
		} else if (e.key === 'ArrowRight' && input.selectionStart === input.value.length) {
			if (accept()) e.preventDefault();
		} else if (e.key === 'Tab') {
			if (accept()) return e.preventDefault();
			// Otherwise complete a command name when only one fits, or list the options.
			const typed = input.value.trimStart();
			if (!typed) return;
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
