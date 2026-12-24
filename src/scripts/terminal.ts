// The terminal: a drawer under the title bar, opened by clicking after the prompt's "$" or pressing
// "/". It has its own prompt line, which keeps the focus: type, press Enter, type again.
//
// Optional by design: every page is reachable through the normal links, and nothing here is the
// only way to find something. Without JavaScript none of it shows.
//
// How it plays:
//   - The title bar suggests "help" in faded text on a first visit, with "← try typing here".
//   - One scene at a time: each command clears the screen, its answer arrives line by line, and a
//     line of story types itself out, ending with the next command (a button, for phones).
//   - The trail: seven commands that tell a short story, shown as seven leaves that fill in.
//     Clicking a filled leaf replays that scene. Finishing it unlocks "rustle": a gale across the
//     screen (LeafWallpaper.astro).
//   - The prompt line suggests the next command in faded text, as the fish shell does: Tab or →
//     takes it, Enter on an empty line runs it.
//
// To add a command, add an entry to COMMANDS (listed by "help") or HIDDEN. The story is TRAIL.

import { GITHUB_URL, LINKEDIN_URL } from '../consts';
import { groups } from '../data/projects';
import { STATUS } from '../data/status';

type Piece =
	| string
	| { text: string; href: string }
	| { text: string; tone: 'ok' | 'warn' | 'dim' }
	| { run: string; reward?: boolean; label?: string };
type Line = Piece | Piece[]; // one piece (often a string), or several on one line

type Toolkit = {
	args: string[];
	print: (...lines: Line[]) => HTMLElement | undefined;
	pause: (ms: number) => Promise<void>;
	go: (href: string) => void;
	/** Wait for the next line typed, as a shell's "[Y/n]" does. */
	ask: (hint: string) => Promise<string>;
};

type Command = { about: string; run: (t: Toolkit) => void | Promise<void> };

const root = document.documentElement;
const prompt = document.getElementById('prompt');
const launcher = document.querySelector<HTMLInputElement>('.term-input'); // the title bar's
const launcherGhost = document.querySelector<HTMLElement>('.term-ghost');
const drawer = document.getElementById('term');
const screen = drawer?.querySelector<HTMLElement>('.term-screen');
const field = drawer?.querySelector<HTMLInputElement>('.term-field');
const suggest = drawer?.querySelector<HTMLElement>('.term-suggest');
const progress = drawer?.querySelector<HTMLOListElement>('.term-progress');
const count = drawer?.querySelector<HTMLElement>('.term-count');
const closer = drawer?.querySelector<HTMLButtonElement>('.term-close');
const posts: Array<{ title: string; href: string }> = JSON.parse(drawer?.dataset.posts || '[]');

const link = (text: string, href: string): Piece => ({ text, href });
const dim = (text: string): Piece => ({ text, tone: 'dim' });
const ok = (text: string): Piece => ({ text, tone: 'ok' });
/** A command as a button. The label is what's shown, when it isn't the command itself. */
const runs = (command: string, reward = false, label?: string): Piece => ({ run: command, reward, label });

const quiet = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = () => matchMedia('(pointer: coarse)').matches;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, quiet() ? 0 : ms));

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

// ---- The coffee story --------------------------------------------------------------------------
//
// Agatha drinks coffee, but it doesn't keep her up: hibiscus tea and yerba mate are more her. So
// "coffee" sets up the stereotype over seven cups, then confesses, earns the barista badge and
// unlocks "tea". Cups count for the visit; the badge is kept across visits, so the secret is only
// revealed once.

const CUPS_TO_CONFESS = 7;

function cups(): number {
	return stored<number>('termCups', 0);
}

/** Whether the coffee confession has happened (on this visit or an earlier one). */
function barista(): boolean {
	try {
		return localStorage.getItem('barista') === '1';
	} catch {
		return cups() >= CUPS_TO_CONFESS;
	}
}

// ---- The trail ---------------------------------------------------------------------------------

/** The story, in order: each command, and the line that leads to it. */
const TRAIL: Array<[command: string, lead: string]> = [
	['whoami', "Every story starts with a name. Who's behind this prompt?"],
	['stack', 'Every engineer has a toolbox. Open mine.'],
	['projects', 'Tools only matter for what they build. See what I built.'],
	['ls writing', 'Building teaches me things, so I write them down. List the articles.'],
	['uptime', "That's the what. Now, how long has this been running?"],
	['coffee', 'Seven years of this runs on something. Refuel.'],
	['sudo hire agatha', 'Fully caffeinated. One command left, and it needs sudo.'],
];

let done: string[] = stored('termTrail', []);
let started: boolean = stored('termStarted', false); // has typed or clicked anything yet
let helped: boolean = stored('termHelped', false);

function next(): string | undefined {
	return TRAIL.find(([c]) => !done.includes(c))?.[0];
}

/**
 * Start the trail again: the leaves regrow, one by one. Only the trail's progress resets; whatever
 * was earned along the way (cups of coffee, easter eggs) stays.
 */
function restart() {
	done = [];
	store('termTrail', done);
	drawProgress(undefined, true);
	fit();
}

function complete(chapter: string) {
	if (!TRAIL.some(([c]) => c === chapter) || done.includes(chapter)) return false;
	done = [...done, chapter];
	store('termTrail', done);
	return true;
}

/** The seven leaves at the top of the drawer. */
function drawProgress(fresh?: string, regrow = false) {
	if (!progress || !count) return;
	const upcoming = next();
	progress.replaceChildren(
		...TRAIL.map(([command], i) => {
			const li = document.createElement('li');
			const leaf = document.createElement('button');
			leaf.type = 'button';
			const isDone = done.includes(command);
			if (isDone) leaf.classList.add('done');
			if (command === upcoming) leaf.classList.add('current');
			if (command === fresh) leaf.classList.add('fresh');
			if (regrow) {
				leaf.classList.add('regrow');
				leaf.style.animationDelay = `${i * 70}ms`;
			}
			leaf.setAttribute('aria-label', `Step ${i + 1}: ${command}${isDone ? ', done. Play it again' : command === upcoming ? ', next' : ''}`);
			leaf.title = isDone || command === upcoming ? command : `step ${i + 1}`;
			if (isDone || command === upcoming) leaf.addEventListener('click', () => typeAndRun(command));
			else leaf.disabled = true;
			li.append(leaf);
			return li;
		}),
	);
	count.textContent = `${done.length}/${TRAIL.length}${cups() ? ` · ☕×${cups()}` : ''}`;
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

/** The folder the reader is in, as the prompt shows it. */
function here(): string {
	if (location.pathname.startsWith('/blog/')) return '~/writing';
	const name = Object.entries(PLACES).find(([, href]) => href === location.pathname && href !== '/')?.[0];
	return name ? `~/${name}` : '~';
}

// ---- Commands ----------------------------------------------------------------------------------

const STATUS_TONE: Record<string, 'ok' | 'warn' | 'dim'> = {
	merged: 'ok',
	deployed: 'ok',
	'in review': 'warn',
	building: 'warn',
	'revamp next': 'warn',
};

/** The Zen of Python (PEP 20), one line per "import this". */
const ZEN = [
	'Beautiful is better than ugly.',
	'Explicit is better than implicit.',
	'Simple is better than complex.',
	'Complex is better than complicated.',
	'Flat is better than nested.',
	'Sparse is better than dense.',
	'Readability counts.',
	"Special cases aren't special enough to break the rules.",
	'Although practicality beats purity.',
	'Errors should never pass silently.',
	'Unless explicitly silenced.',
	'In the face of ambiguity, refuse the temptation to guess.',
	'There should be one-- and preferably only one --obvious way to do it.',
	"Although that way may not be obvious at first unless you're Dutch.",
	'Now is better than never.',
	'Although never is often better than *right* now.',
	"If the implementation is hard to explain, it's a bad idea.",
	'If the implementation is easy to explain, it may be a good idea.',
	"Namespaces are one honking great idea -- let's do more of those!",
];

/** "fortune": famous lines from computing, each with who said it and where. */
const FORTUNES: Array<[quote: string, source: string]> = [
	['Talk is cheap. Show me the code.', 'Linus Torvalds, Linux kernel mailing list, 2000'],
	['Given enough eyeballs, all bugs are shallow.', 'Eric S. Raymond, naming "Linus\'s Law", 1997'],
	['Real artists ship.', 'Steve Jobs, to the Macintosh team, 1983'],
	['Design is not just what it looks like and feels like. Design is how it works.', 'Steve Jobs, 2003'],
	['Stay hungry. Stay foolish.', 'Steve Jobs, Stanford commencement, 2005, quoting the Whole Earth Catalog'],
	['Premature optimization is the root of all evil.', 'Donald Knuth, 1974'],
	['Beware of bugs in the above code; I have only proved it correct, not tried it.', 'Donald Knuth, 1977'],
	['Program testing can be used to show the presence of bugs, but never to show their absence.', 'Edsger W. Dijkstra, 1970'],
	[
		'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
		'Brian Kernighan, The Elements of Programming Style, 1974',
	],
	['Any fool can write code that a computer can understand. Good programmers write code that humans can understand.', 'Martin Fowler, Refactoring, 1999'],
	["It's easier to ask forgiveness than it is to get permission.", 'Grace Hopper'],
	['The best way to predict the future is to invent it.', 'Alan Kay, 1971'],
	[
		'The Analytical Engine weaves algebraical patterns just as the Jacquard loom weaves flowers and leaves.',
		'Ada Lovelace, 1843',
	],
];

/** A random line from a list, never the same one twice in a row. */
const lastPicked = new Map<unknown[], number>();
function pick<T>(list: T[]): T {
	let i = Math.floor(Math.random() * list.length);
	if (list.length > 1 && i === lastPicked.get(list)) i = (i + 1) % list.length;
	lastPicked.set(list, i);
	return list[i];
}

// ---- Autumn (#25) ----------------------------------------------------------------------------------
//
// The Konami code (↑ ↑ ↓ ↓ ← → ← → B A), typed anywhere but a text field, turns the wallpaper to
// autumn for a minute. Finding every egg unlocks "theme --autumn", which keeps it on.

const AUTUMN_FOR = 60_000;
let autumnEnds = 0;

function setAutumn(on: boolean, keep = false) {
	window.clearTimeout(autumnEnds);
	document.documentElement.classList.toggle('autumn', on);
	try {
		if (keep && on) localStorage.setItem('autumn', '1');
		else localStorage.removeItem('autumn');
	} catch {
		// Storage blocked: it lasts for this page.
	}
	if (on && !keep) autumnEnds = window.setTimeout(() => setAutumn(false), AUTUMN_FOR);
}

const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
let konami = 0;
document.addEventListener('keydown', (e) => {
	const target = e.target as HTMLElement | null;
	if (target?.closest('input, textarea, select, [contenteditable]')) return;
	const key = e.key.toLowerCase();
	// A wrong key starts over, but an extra ↑ ("↑ ↑ ↑ ↓ …") still counts as the code's start.
	if (key === KONAMI[konami]) konami++;
	else if (key === 'arrowup') konami = konami === 2 ? 2 : 1;
	else konami = 0;
	if (konami < KONAMI.length) return;
	konami = 0;
	const kept = (() => {
		try {
			return localStorage.getItem('autumn') === '1';
		} catch {
			return false;
		}
	})();
	if (!kept) setAutumn(true);
	discover('konami', !drawer?.hidden);
});

/** Who Agatha is, in two lines: shared by whoami and man agatha. */
const INTRO = [
	'Agatha Makori, software engineer, in Kenya.',
	'Backend systems and APIs in Python and Go, since 2019. Increasingly, AI that people can rely on: answers that show where they came from, and say "I don\'t know" when they should.',
];

const COMMANDS: Record<string, Command> = {
	help: {
		about: 'what you can type here',
		run: ({ print }) => {
			const width = Math.max(...Object.keys(COMMANDS).map((name) => USAGE[name]?.length ?? name.length));
			print(
				...Object.entries(COMMANDS).map(([name, c]): Line => [(USAGE[name] ?? name).padEnd(width + 3), dim(c.about)]),
				'',
				dim('A few commands are hidden. So are some files.'),
			);
		},
	},
	whoami: {
		about: 'who I am, briefly',
		run: ({ print }) => print(...INTRO),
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
			for (const group of groups.filter((g) => ['Featured', 'At work', 'Open source'].includes(g.title))) {
				print(dim(`# ${group.title.toLowerCase()}`));
				for (const p of group.projects) {
					const status: Piece[] = p.status ? [{ text: `● ${p.status}`, tone: STATUS_TONE[p.status] ?? 'dim' }] : [];
					print([`  ${p.name} `, ...status]);
				}
			}
			const count = (title: string) => groups.find((g) => g.title === title)?.projects.length ?? 0;
			print(dim('# more'), `  ${count('In progress')} in progress, ${count('More projects') + count('Earlier work')} more.`, ['  The whole story: ', link('projects/', PLACES.projects)]);
		},
	},
	ls: {
		about: 'list folders, or the articles in writing/',
		run: (t) => {
			// Options: "-a" shows the hidden file; any other ("-t", "-l") is accepted and ignored, as the
			// pages print "ls -t writing/" (#50).
			const flags = t.args.filter((a) => a.startsWith('-'));
			const args = t.args.filter((a) => !a.startsWith('-'));
			const { print } = t;
			// "ls -a" (or -la, -al): the folders, plus the hidden file that holds the easter-egg hunt.
			if (flags.some((f) => /^-[a-z]*a/.test(f)) && !args.length) {
				return void print([
					link('writing/', PLACES.writing),
					'  ',
					link('projects/', PLACES.projects),
					'  ',
					link('about/', PLACES.about),
					'  ',
					runs('cat .easter-eggs', false, '.easter-eggs'),
				]);
			}
			const where = (args[0] ?? '').replace(/^~\//, '').replace(/\/+$/, '');
			if (where === 'writing') {
				if (!posts.length) return void print(dim('(empty)'));
				return void print(...posts.map((p): Line => [link(p.title, p.href)]));
			}
			if (where === 'projects') return COMMANDS.projects.run(t);
			// The footer's "ls ~/links".
			if (where === 'links') {
				return void print([link('github', GITHUB_URL), '  ', link('linkedin', LINKEDIN_URL), '  ', link('rss', '/rss.xml')]);
			}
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
				// After the confession, the load average tells the truth.
				[dim('load average: '), `curiosity 0.98, ${barista() ? 'hibiscus' : 'coffee'} 0.71, open tabs 1.42`],
			);
		},
	},
	coffee: {
		about: 'brew a cup',
		run: async ({ print, pause }) => {
			const cup = cups() + 1;
			const knew = barista(); // revealed on an earlier visit
			store('termCups', cup);
			const bar = print('☕ brewing [          ]');
			for (let filled = 1; filled <= 10; filled++) {
				await pause(70);
				if (bar) bar.textContent = `☕ brewing [${'#'.repeat(filled)}${' '.repeat(10 - filled)}]`;
			}
			if (knew) return void print(`Cup #${cup}. You know my secret now.`);
			const said: Record<number, string> = {
				1: "Cup #1 served. Focus +20%. (Between us: coffee isn't really my drink. Keep refilling.)",
				2: 'Cup #2. Debugging at full speed.',
				3: 'Cup #3. Hands slightly shaking. Maybe switch to water?',
				4: 'Cup #4. The coffee machine has filed a complaint.',
				5: 'Cup #5. The machine has formed a union. Demands: weekends.',
				6: 'Cup #6. Someone swapped the beans for decaf. Trust no one.',
			};
			if (cup < CUPS_TO_CONFESS) return void print(said[cup]);
			print(
				`Cup #${cup}. Confession: coffee doesn't actually keep me up. Never has. I've been holding this cup for show.`,
				'',
				[{ text: '☕ Barista badge unlocked.', tone: 'warn' }],
			);
			try {
				localStorage.setItem('barista', '1');
			} catch {
				// Storage blocked: the badge lasts for this visit (see barista()).
			}
		},
	},
	'sudo hire agatha': {
		about: 'run the hiring checks',
		run: async ({ print, pause, ask }) => {
			print('[sudo] checking requirements...');
			await pause(450);
			for (const check of [
				'Python, Go and backend engineering',
				'APIs and third-party integrations',
				'Production debugging',
				'Database and systems thinking',
				'Applied AI experimentation',
				'Comfortable with complicated problems',
			]) {
				print([ok('[✓]'), ` ${check}`]);
				await pause(240);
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
			// Autumn: a reward for finding every easter egg; "--green" turns it off.
			if (want === 'autumn' || want === 'green') {
				if (eggsFound().length < EGGS.length) {
					return void print(['theme: autumn is locked. Find every easter egg first: ', runs('cat .easter-eggs', false, '.easter-eggs')]);
				}
				setAutumn(want === 'autumn', true);
				return void print(want === 'autumn' ? 'theme: autumn, until you type theme --green' : 'theme: green again');
			}
			if (want !== 'dark' && want !== 'light') return void print('usage: theme --dark | theme --light');
			const isDark = root.classList.contains('dark');
			if ((want === 'dark') !== isDark) document.querySelector<HTMLButtonElement>('[data-control="theme"]')?.click();
			print(`theme: ${want}`);
		},
	},
	trail: {
		about: 'where you are on the trail; trail --restart starts again',
		run: async ({ args, print }) => {
			if (/^-*restart$/i.test(args[0] ?? '')) {
				restart();
				print('Trail reset. The leaves are growing back.');
				await tell(`Fresh start. ${TRAIL[0][1]}`, [runs(TRAIL[0][0])]);
				return;
			}
			const upcoming = next();
			print(
				...TRAIL.map(([command]): Line =>
					done.includes(command) ? [ok('✓ '), command] : command === upcoming ? [dim('→ '), command, dim('  (next)')] : dim(`· ${command}`),
				),
			);
			await tell(
				upcoming ? `${done.length} of ${TRAIL.length} done. Carry on:` : "All seven done. Walk it again?",
				upcoming ? [runs(upcoming), dim(' · or start over: '), runs('trail --restart')] : [runs('trail --restart')],
			);
		},
	},
	clear: { about: 'a clean screen', run: () => undefined },
	exit: {
		about: 'close the terminal',
		run: async ({ print, pause }) => {
			print('logout');
			await pause(300);
			hide();
		},
	},
};

/** How a command is written in "help", when it takes something. */
const USAGE: Record<string, string> = {
	cd: 'cd <folder>',
	ls: 'ls [writing]',
	theme: 'theme --dark',
	trail: 'trail [--restart]',
};

// Not in "help": for the curious. "rustle" is the trail's reward, but works any time.
const HIDDEN: Record<string, Command> = {
	rustle: {
		about: '',
		run: ({ print }) => {
			if (quiet()) return void print('Your device asks for less motion, so the leaves stay put. They appreciate the thought.');
			print('🍃 Hold on to something.');
			window.dispatchEvent(new CustomEvent('leaf-gale'));
		},
	},
	'sudo rm -rf /': { about: '', run: ({ print }) => void print('Nice try. The leaves are load-bearing.') },
	sudo: { about: '', run: ({ print }) => void print(['agatha is not in the sudoers file. Try: ', runs('sudo hire agatha')]) },
	'hire agatha': { about: '', run: ({ print }) => void print(['Permission denied. Try: ', runs('sudo hire agatha')]) },
	vim: { about: '', run: ({ print }) => void print("You're in vim now. Just kidding. Nobody knows how to leave vim.") },
	hello: { about: '', run: ({ print }) => void print('Hi! Glad you came in.') },
	pwd: { about: '', run: ({ print }) => void print(`/home/agatha${location.pathname.replace(/\/$/, '')}`) },
	writing: { about: '', run: (t) => COMMANDS.ls.run({ ...t, args: ['writing'] }) },
	about: { about: '', run: ({ go }) => go(PLACES.about) },
	'make coffee': { about: '', run: (t) => COMMANDS.coffee.run(t) },
	// ---- Eggs about Agatha (#23): every detail here is hers; nothing is invented. ----
	bake: {
		about: '',
		run: async ({ args, print, pause }) => {
			const asked = args.join(' ').toLowerCase();
			const rolls = asked ? /roll|cinnamon/.test(asked) : Math.random() < 0.25;
			if (asked && !rolls && !/cake/.test(asked)) {
				return void print(['I bake cakes (a mean carrot cake) and cinnamon rolls. Try: ', runs('bake cake'), ' or ', runs('bake cinnamon rolls')]);
			}
			const bar = print('🔥 preheating [          ]');
			for (let filled = 1; filled <= 10; filled++) {
				await pause(70);
				if (bar) bar.textContent = `🔥 preheating [${'#'.repeat(filled)}${' '.repeat(10 - filled)}]`;
			}
			// Cakes are often the carrot cake, her signature; always when asked for by name.
			const carrot = /carrot/.test(asked) || (!rolls && Math.random() < 0.5);
			print(
				rolls
					? '🌀 Cinnamon rolls. I know how; they just need more of my attention. These ones got it.'
					: carrot
						? "🥕 Carrot cake's out. The mean one."
						: "🎂 Cake's out. Tip: if it sinks, someone opened the oven too early. Same with deploys.",
			);
		},
	},
	hike: {
		about: '',
		run: async ({ print, pause }) => {
			// A two-tiered waterfall, drawn top down as if climbing past it.
			const falls = [
				'  _____/\\/\\_____',
				'  |    ||||    |      upper tier',
				'  |____||||____|',
				'       ||||',
				'   ____||||____',
				'   |   ||||   |       lower tier',
				'   |   ||||   |',
				' ~~~~~~~~~~~~~~~~~',
			];
			for (const line of falls) {
				print(dim(line));
				await pause(110);
			}
			print('', 'Kimakia Falls, Gatanga. A two-tiered cascade, and worth every step.');
		},
	},
	man: {
		about: '',
		run: ({ args, print }) => {
			if (args.join(' ').toLowerCase() !== 'agatha') {
				return void print(args.length ? `No manual entry for ${args.join(' ')}` : ['What manual page do you want? Try: ', runs('man agatha')]);
			}
			print(
				dim('AGATHA(1)                 User Commands                 AGATHA(1)'),
				'',
				'NAME',
				'    agatha - software engineer, in Kenya',
				'',
				'SYNOPSIS',
				['    ', runs('sudo hire agatha')],
				'',
				'DESCRIPTION',
				...INTRO.map((line) => `    ${line}`),
				'',
				'BUGS',
				barista()
					? '    Claims to run on coffee. Actually runs on hibiscus tea and yerba mate.'
					: ['    Documentation claims a coffee dependency. Under investigation (see ', runs('coffee'), ').'],
				'',
				'SEE ALSO',
				['    ', runs('projects', false, 'projects(1)'), ', ', runs('ls writing', false, 'writing(1)')],
			);
		},
	},
	// ---- Developer jokes (#24) ----
	'git blame': { about: '', run: ({ print }) => void print("It was me. It's always me.") },
	'import this': {
		about: '',
		run: ({ print }) => {
			print(pick(ZEN), dim('  (The Zen of Python, by Tim Peters. Run it again for another line.)'));
		},
	},
	'make sandwich': { about: '', run: ({ print }) => void print('What? Make it yourself.') },
	'sudo make sandwich': { about: '', run: ({ print }) => void print('Okay. 🥪') },
	sl: {
		about: '',
		run: async ({ print, pause }) => {
			// A real terminal's joke: mistype "ls" as "sl" and a steam train crosses the screen.
			const train = [
				'      o O °     ',
				'   ____||___ _______ ',
				'  |[]  ||   |       |',
				' _|_____||__|_______|',
				'   (o)(o)    (o)  (o) ',
			];
			const rows = train.map(() => print(''));
			const width = Math.max(24, Math.floor((screen?.clientWidth ?? 400) / 8.5) - 4);
			const frame = (offset: number) =>
				rows.forEach((row, i) => {
					if (!row) return;
					const art = train[i];
					row.textContent = (offset >= 0 ? ' '.repeat(offset) + art : art.slice(-offset)).slice(0, width);
				});
			if (quiet()) frame(2);
			else {
				for (let offset = width; offset > -train[1].length; offset -= 2) {
					frame(offset);
					await pause(40);
				}
				rows.forEach((row) => row?.remove());
			}
			print(['Choo choo. You meant ', runs('ls'), ", didn't you?"]);
		},
	},
	ping: {
		about: '',
		run: async ({ args, print, pause }) => {
			if (args.join(' ').toLowerCase() !== 'agatha') {
				return void print(args.length ? `ping: ${args.join(' ')}: unknown host` : ['ping: usage: ', runs('ping agatha')]);
			}
			print('PING agatha (LinkedIn): 56 data bytes');
			// No promises about reply times: the times are jokes.
			const times = ['soon-ish', 'after this cake comes out of the oven', 'worth the wait'];
			for (const [i, time] of times.entries()) {
				await pause(420);
				print(`64 bytes from agatha: icmp_seq=${i + 1} ttl=64 time=${time}`);
			}
			print(
				'',
				dim('--- agatha ping statistics ---'),
				'3 packets transmitted, 3 received, 0% packet loss',
				['Say hello: ', link('LinkedIn', LINKEDIN_URL)],
			);
		},
	},
	fortune: {
		about: '',
		run: ({ print }) => {
			const [quote, source] = pick(FORTUNES);
			print(quote, dim(`  — ${source}`));
		},
	},
	// A tweet Agatha liked (#39), credited to its author.
	'train agatha': {
		about: '',
		run: async ({ print, pause }) => {
			const bar = print('Epoch 1/1 [          ]');
			for (let filled = 1; filled <= 10; filled++) {
				await pause(90);
				if (bar) bar.textContent = `Epoch 1/1 [${'#'.repeat(filled)}${' '.repeat(10 - filled)}]${filled === 10 ? ' done' : ''}`;
			}
			print(
				'unfortunately for the machines, i was also trained on the internet unsupervised',
				dim('  — @basedsaraconnor, on X'),
			);
		},
	},
	// The real fuel, unlocked by the coffee confession.
	tea: {
		about: '',
		run: async ({ print, pause }) => {
			if (!barista()) return void print('Not yet. Finish your coffee first.');
			const cup = stored<number>('termTeas', 0) + 1;
			store('termTeas', cup);
			const hibiscus = cup % 2 === 1;
			const bar = print(`${hibiscus ? '🌺' : '🧉'} steeping [          ]`);
			for (let filled = 1; filled <= 10; filled++) {
				await pause(70);
				if (bar) bar.textContent = `${hibiscus ? '🌺' : '🧉'} steeping [${'#'.repeat(filled)}${' '.repeat(10 - filled)}]`;
			}
			if (cup === 1) print('Hibiscus. Deep red, a little tart. Now this is more like me.');
			else if (cup === 2) print('Yerba mate. The actual fuel. Ask me about it.');
			else print(hibiscus ? `Hibiscus, cup #${cup}. Good choice.` : `Yerba mate, cup #${cup}. Good choice.`);
		},
	},
};
HIDDEN.hi = HIDDEN.hello;

// ---- The easter-egg hunt -----------------------------------------------------------------------
//
// "ls -a" shows a hidden file, ".easter-eggs"; "cat .easter-eggs" shows how many have been found.
// Finds are kept across visits (localStorage), unlike the trail, and a trail restart keeps them.
// Add an egg here when adding a hidden command; the total follows from this list.

/** Each egg: the command that finds it, and a hint shown until it's found. */
const EGGS: Array<[command: string, hint: string]> = [
	['rustle', 'what wind does to leaves'],
	['vim', 'an editor nobody can leave'],
	['sudo rm -rf /', 'the most dangerous command there is'],
	['sudo', 'ask for admin rights, for anything'],
	['hire agatha', 'hiring, without the magic word'],
	['pwd', 'where am I?'],
	['hello', 'just say it'],
	['tea', 'the real fuel'],
	['bake', 'something warm from the oven'],
	['hike', 'a walk to the water'],
	['man agatha', 'read the manual'],
	['git blame', 'who broke it?'],
	['import this', 'a poem hidden in a language'],
	['make sandwich', 'ask for lunch'],
	['sudo make sandwich', 'ask for lunch, with authority'],
	['sl', 'a typo with a whistle'],
	['ping agatha', 'is she there?'],
	['fortune', 'a cookie with advice'],
	['train agatha', 'what they do to models'],
	['konami', 'an old cheat code, typed anywhere but here'],
];

/** Which egg a command finds, if any. */
function eggFor(name: string): string | undefined {
	const egg = name === 'hi' ? 'hello' : name;
	if (egg === 'man' || egg === 'ping') return undefined; // only "man agatha" and "ping agatha" count; see run()
	if (egg === 'tea' && !barista()) return undefined; // locked: trying it isn't finding it
	return EGGS.some(([c]) => c === egg) ? egg : undefined;
}

function eggsFound(): string[] {
	try {
		const found = JSON.parse(localStorage.getItem('eggsFound') ?? '[]');
		return Array.isArray(found) ? found : [];
	} catch {
		return [];
	}
}

/** Mark an egg found; the first time, say so (in the terminal, unless it's closed). */
function discover(egg: string | undefined, announce = true) {
	if (!egg) return;
	const found = eggsFound();
	if (found.includes(egg)) return;
	found.push(egg);
	try {
		localStorage.setItem('eggsFound', JSON.stringify(found));
	} catch {
		// Storage blocked: the find still counts for this page.
	}
	const all = found.length >= EGGS.length;
	if (!announce) return;
	print('', [
		{ text: '🥚 Easter egg found ', tone: 'warn' },
		dim(`(${found.length}/${EGGS.length})`),
		...(all ? [" That's all of them, for now. You've seen everything."] : [' Keep looking: ', runs('cat .easter-eggs', false, '.easter-eggs')]),
	]);
}

// "./agatha.exe --status": the home page's status panel, printed here (#10). The page shows the
// command, so typing it has to work.
HIDDEN['./agatha.exe'] = {
	about: '',
	run: ({ args, print }) => {
		if (args.length && !/^--?status$/i.test(args[0])) return void print(['usage: ', runs('./agatha.exe --status')]);
		const width = Math.max(...STATUS.map((s) => s.label.length)) + 3;
		print(
			[{ text: 'AGATHA.EXE', tone: 'warn' }],
			...STATUS.map((s): Line => [
				dim(s.label.padEnd(width)),
				s.href ? link(s.value, s.href) : s.value,
				...(s.hint ? [dim(` (${s.hint})`)] : []),
			]),
		);
	},
};
HIDDEN['agatha.exe'] = HIDDEN['./agatha.exe'];

HIDDEN.cat = {
	about: '',
	run: ({ args, print }) => {
		const file = args.join(' ');
		// The About page's "cat about.md": its first two paragraphs (keep in step with about.astro),
		// and the way to the whole page (#50).
		if (/^(~\/)?about(\.md)?$/.test(file)) {
			return void print(
				"I'm Agatha, a software engineer. I've built backend systems and APIs professionally since late 2019, in Python and Go. At work, I solve problems in complex systems; I enjoy understanding how they work and turning ideas into software people can depend on.",
				"Outside work, I'm exploring AI that earns trust, and particularly the gap between an AI demo and something people can actually rely on.",
				'',
				['The whole page: ', link('about/', PLACES.about)],
			);
		}
		if (file !== '.easter-eggs') {
			return void print(file ? `cat: ${file}: no such file or directory` : 'cat: which file? Try: ls -a');
		}
		const found = eggsFound();
		print(dim(`# easter eggs: ${found.length} of ${EGGS.length} found`));
		for (const [command, hint] of EGGS) {
			print(found.includes(command) ? [ok('  ✓ '), command] : [dim('  ??? '), dim(`(${hint})`)]);
		}
		if (!found.length) print('', 'None yet. Hidden commands are worth guessing.');
	},
};

/** Which trail step a command counts as. */
function chapter(name: string, args: string[]): string {
	const folder = args.find((a) => !a.startsWith('-'))?.replace(/^~\//, '').replace(/\/+$/, ''); // skip options: ls -t writing/
	if (name === 'ls' && folder === 'writing') return 'ls writing';
	if (name === 'ls' && folder === 'projects') return 'projects';
	if (name === 'writing') return 'ls writing';
	if (name === 'make coffee') return 'coffee';
	return name;
}

/** Commands that take something after their name ("cd projects"). Others must be typed exactly. */
const TAKES_ARGS = new Set(['cd', 'ls', 'theme', 'trail', 'cat', 'bake', 'man', 'ping', './agatha.exe', 'agatha.exe']);

/**
 * The command a line means: an exact match, or a command that takes arguments followed by them.
 * So "sudo hire agata" isn't swallowed by "sudo"; it's a typo, and gets a correction.
 */
function find(line: string): { name: string; command: Command; args: string[] } | undefined {
	const all = { ...COMMANDS, ...HIDDEN };
	const names = Object.keys(all).sort((a, b) => b.length - a.length);
	const lower = line.toLowerCase();
	const name = names.find((n) => lower === n || (TAKES_ARGS.has(n) && lower.startsWith(`${n} `)));
	if (!name) return undefined;
	return { name, command: all[name], args: line.slice(name.length).trim().split(/\s+/).filter(Boolean) };
}

/**
 * The commands a misspelling may be corrected to: the ones "help" lists, plus "rustle" once the
 * trail has announced it. Other hidden commands are never suggested, so typos don't give them away.
 */
function correctable(): string[] {
	return [
		...Object.keys(COMMANDS),
		...(done.length === TRAIL.length ? ['rustle'] : []),
		...(barista() ? ['tea'] : []),
	];
}

/**
 * The command a mistyped line probably meant, or undefined: "rustke" → "rustle", "stak" → "stack",
 * "sudo hire agata" → "sudo hire agatha". Allows two wrong letters (one for commands of four letters
 * or fewer), and only when one command is clearly closest. Whole lines are compared with multi-word
 * commands, and the first word with one-word commands, keeping what was typed after it
 * ("lss writing" → "ls writing").
 */
function correction(line: string): string | undefined {
	const lower = line.toLowerCase();
	const [word, ...rest] = lower.split(' ');
	// Short commands allow one wrong letter, longer ones two.
	const near = (typed: string, name: string) => distance(typed, name) <= (name.length <= 4 ? 1 : 2);
	const whole = correctable().find((n) => n.includes(' ') && near(lower, n));
	if (whole) return whole;
	const options = correctable()
		.filter((n) => !n.includes(' ') && near(word, n))
		.sort((a, b) => distance(word, a) - distance(word, b));
	// Only guess when one command is clearly closest: "cs" is as close to "cd" as to "ls", so no guess.
	const tie = options.length > 1 && distance(word, options[0]) === distance(word, options[1]);
	const first = tie ? undefined : options[0];
	const fixed = first ? [first, ...rest].join(' ') : undefined;
	return fixed && fixed !== lower ? fixed : undefined;
}

/**
 * How many single-letter edits turn one word into another, counting two neighbouring letters
 * swapped as one edit ("tae" → "tea"), since that's the most common typo of all (optimal string
 * alignment distance).
 */
function distance(a: string, b: string): number {
	const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
	for (let i = 1; i <= a.length; i++) {
		for (let j = 1; j <= b.length; j++) {
			const cost = a[i - 1] === b[j - 1] ? 0 : 1;
			d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
			if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
		}
	}
	return d[a.length][b.length];
}

// ---- The screen --------------------------------------------------------------------------------

let order = 0; // position of the next line in this scene, for its arrival delay

function render(line: Line, into: HTMLElement) {
	for (const piece of Array.isArray(line) ? line : [line]) {
		if (typeof piece === 'string') into.append(piece);
		else if ('run' in piece) {
			// A command you can click instead of typing (handy on phones).
			const button = document.createElement('button');
			button.type = 'button';
			button.className = piece.reward ? 'term-run reward' : 'term-run';
			button.textContent = piece.label ?? piece.run;
			button.setAttribute('aria-label', `Run ${piece.run}`);
			button.addEventListener('click', () => typeAndRun(piece.run));
			into.append(button);
		} else if ('href' in piece) {
			const a = document.createElement('a');
			a.href = piece.href;
			a.textContent = piece.text;
			// Other sites open in a new tab, so this site (and the terminal) stays where it was.
			if (/^https?:/.test(piece.href)) {
				a.target = '_blank';
				a.rel = 'noopener';
			}
			into.append(a);
		} else {
			const span = document.createElement('span');
			span.className = `term-${piece.tone}`;
			span.textContent = piece.text;
			into.append(span);
		}
	}
	if (!into.textContent) into.innerHTML = '&nbsp;';
}

function print(...lines: Line[]): HTMLElement | undefined {
	if (!screen) return undefined;
	let last: HTMLElement | undefined;
	for (const line of lines) {
		last = document.createElement('div');
		last.className = 'term-out';
		last.style.setProperty('--i', String(order++));
		render(line, last);
		screen.append(last);
	}
	return last;
}

/** Start a new scene: a clean screen with the command at the top. */
function scene(command: string) {
	if (!screen) return;
	screen.replaceChildren();
	screen.scrollTop = 0;
	order = 0;
	print([{ text: 'agatha@makori', tone: 'warn' }, `:${here()}$ ${command}`]);
}

/** Type a line of story out, letter by letter, then add what comes after it (the next command). */
async function tell(text: string, after: Piece[] = []) {
	if (!screen) return;
	const box = document.createElement('div');
	box.className = 'term-out term-next';
	box.style.setProperty('--i', String(order++));
	screen.append(box);
	const words = document.createElement('span');
	box.append(words);
	await wait(order * 45 + 150); // after the answer's lines have arrived
	for (let i = 1; i <= text.length; i++) {
		words.textContent = text.slice(0, i);
		if (!quiet()) await new Promise((r) => setTimeout(r, 14));
	}
	if (after.length) {
		box.append(' ');
		render(after, box);
	}
	box.scrollIntoView({ block: 'nearest' });
}

// ---- The drawer --------------------------------------------------------------------------------

function show(focus = true) {
	if (!drawer || !field) return;
	const opening = drawer.hidden;
	drawer.hidden = false;
	drawProgress();
	fit();
	if (opening && !screen?.childElementCount) {
		const upcoming = next();
		if (!started || !done.length) {
			void tell(
				started ? 'Welcome back. Pick up where you left off:' : 'This is a real terminal (well, a small one). Type a command, or click one.',
				[runs(suggestion() || 'help')],
			);
		} else if (upcoming) {
			void tell(`Welcome back. You're ${done.length}/${TRAIL.length} along. Pick up where you left off:`, [
				runs(upcoming),
				dim(' · or start over: '),
				runs('trail --restart'),
			]);
		} else {
			void tell("Welcome back. You've walked the whole trail. The gale is yours:", [
				runs('rustle', true),
				dim(' · or walk it again: '),
				runs('trail --restart'),
			]);
		}
	}
	if (focus) field.focus();
	begin();
}

function hide() {
	if (!drawer) return;
	drawer.hidden = true;
	answering?.resolve('n');
	fit();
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

// ---- Suggestions -------------------------------------------------------------------------------

/** What a question is waiting for, if one is: "[Y/n]" and the like. */
let answering: { hint: string; resolve: (line: string) => void } | undefined;

function suggestion(): string {
	if (answering) return answering.hint;
	if (!helped && !done.length) return 'help';
	return next() ?? (done.length === TRAIL.length ? 'rustle' : '');
}

/** Size the inputs to their text and show the faded suggestion after it. */
function fit() {
	const s = suggestion();
	const rest = (typed: string) => (s && s.startsWith(typed.toLowerCase()) ? s.slice(typed.length) : '');
	if (field && suggest) {
		field.style.width = `${field.value.length + 0.6}ch`;
		suggest.textContent = rest(field.value);
		field.setAttribute('aria-label', `Command. Press Enter to run it.${s ? ` Suggested: ${s}.` : ''}`);
	}
	if (launcher && launcherGhost) {
		launcher.style.width = '0.5ch';
		launcherGhost.textContent = drawer?.hidden ? s : '';
		launcher.setAttribute('aria-label', `Open the terminal.${s ? ` Suggested command: ${s}.` : ''}`);
	}
	prompt?.classList.toggle('is-new', !started);
}

function accept(): boolean {
	if (!field || !suggest?.textContent) return false;
	field.value += suggest.textContent;
	fit();
	field.setSelectionRange(field.value.length, field.value.length);
	return true;
}

// ---- Running a line ----------------------------------------------------------------------------

let busy = false;

/** Wait for the next line typed, as a shell's "[Y/n]" does. The hint is the faded default. */
function ask(hint: string): Promise<string> {
	return new Promise<string>((resolve) => {
		answering = { hint, resolve };
		fit();
		field?.focus({ preventScroll: true });
	});
}

let telling: Promise<void> = Promise.resolve();

function begin() {
	if (started) return;
	started = true;
	store('termStarted', true);
	fit();
}

async function run(raw: string, { focusAfter = true } = {}) {
	begin();
	const line = raw.trim().replace(/\s+/g, ' ');

	if (answering) {
		const { resolve, hint } = answering;
		answering = undefined;
		print([dim('> '), line || hint || 'n']);
		fit();
		resolve(line);
		return;
	}

	scene(line);
	if (!line) return;
	remember(line);
	let found = find(line);
	if (!found) {
		const fix = correction(line);
		if (fix) {
			// As zsh does: offer the correction, and only run it on a yes. No is the default, so a
			// stray Enter runs nothing; typing another command instead just runs that one.
			print([`correct '${line}' to '${fix}'? [y/N] `, runs('y'), ' ', runs('n')]);
			const answer = (await ask('')).trim();
			if (/^y(es)?$/i.test(answer)) return run(fix);
			if (!answer || /^no?$/i.test(answer)) return void print("Okay, I'll leave it.");
			return run(answer);
		}
		// "sudo <anything else>": the sudoers joke.
		if (/^sudo /i.test(line)) {
			print(['agatha is not in the sudoers file. Try: ', runs('sudo hire agatha')]);
			return discover('sudo');
		}
		// A real command with extra words after it ("whoami please"): run it, as a shell would.
		const word = line.split(' ')[0];
		found = find(word);
		if (!found) {
			print(`command not found: ${word}`);
			await tell('Not one of mine (yet). Try', [runs('help')]);
			return;
		}
	}

	busy = true;
	try {
		await found.command.run({
			args: found.args,
			print,
			pause: wait,
			// The next page's prompt types the "cd" itself, so this only has to go there.
			go: (href) => {
				hide();
				location.href = href;
			},
			ask,
		});
	} finally {
		busy = false;
	}

	const withAgatha = (found.name === 'man' || found.name === 'ping') && found.args.join(' ').toLowerCase() === 'agatha';
	discover(withAgatha ? `${found.name} agatha` : eggFor(found.name));

	// The story: after help or a step, say what comes next.
	const name = chapter(found.name, found.args);
	const fresh = complete(name);
	if (fresh) drawProgress(name);
	fit();
	if (focusAfter && !drawer?.hidden) field?.focus({ preventScroll: true });

	const upcoming = next();
	// Coffee and tea tell their own story: refill until the confession, then the real fuel.
	const back: Piece[] = upcoming && !fresh ? [dim(' · back to the trail: '), runs(upcoming)] : [];
	const refill: Piece[] =
		name === 'coffee' ? (barista() ? [dim(' · '), runs('tea', true)] : [dim(' · '), runs('coffee', false, '☕ refill?')]) : [];
	if (name === 'coffee' || name === 'make coffee') drawProgress();
	if (name === 'coffee' && !fresh) {
		telling = barista()
			? tell(cups() === CUPS_TO_CONFESS ? 'The real fuel is something else. Try:' : 'You know where the real fuel is:', [
					runs('tea', true),
					...back,
				])
			: tell('Another?', [runs('coffee', false, '☕ refill?'), ...back]);
	} else if (name === 'tea' && barista()) {
		telling = tell('Steep another?', [runs('tea', true), ...back]);
	} else if (name === 'help') {
		helped = true;
		store('termHelped', true);
		telling = tell(
			done.length ? 'You were on the trail. Next:' : 'New here? Follow the trail: seven steps, each one tells you the next.',
			upcoming ? [runs(upcoming)] : [],
		);
	} else if (fresh && upcoming) {
		telling = tell(TRAIL.find(([c]) => c === upcoming)![1], [runs(upcoming), ...refill]);
	} else if (fresh) {
		telling = tell("That's the whole trail. You've earned something. Brace yourself, then:", [
			runs('rustle', true),
			dim(' · or walk it again: '),
			runs('trail --restart'),
			...refill,
		]);
	} else if (TRAIL.some(([c]) => c === name) && upcoming) {
		telling = tell('A rerun. Back to the trail:', [runs(upcoming)]);
	} else if (name === 'rustle' && !quiet()) {
		telling = tell('Give it a few seconds; they grow back. Again?', [runs('rustle', true)]);
	} else if (name === 'clear') {
		telling = tell(upcoming ? 'Clean slate. Next on the trail:' : 'Clean slate.', upcoming ? [runs(upcoming)] : []);
	}
	await telling;
}

/** Type a command into the prompt line, letter by letter, then run it: for the buttons. */
async function typeAndRun(command: string) {
	if (!field || busy) return;
	if (drawer?.hidden) show(!touch());
	busy = true;
	field.value = '';
	for (const letter of command) {
		field.value += letter;
		fit();
		await wait(35);
	}
	await wait(140);
	field.value = '';
	busy = false;
	fit();
	// On a phone, keep the keyboard closed for a tap: the next step is a button too.
	await run(command, { focusAfter: !touch() || document.activeElement === field });
}

// ---- Wiring ------------------------------------------------------------------------------------

if (prompt && launcher && launcherGhost && drawer && screen && field && suggest) {
	launcher.hidden = false;
	prompt.classList.add('is-ready');
	fit();

	// The title bar's prompt opens the drawer and hands the typing over to its prompt line.
	// With a keyboard, Tab passes through it like any field, on to the menu (#18): the drawer
	// opens when you type there, carrying the letters over, or press Enter.
	launcher.addEventListener('keydown', (e) => {
		if (e.key !== 'Enter') return;
		e.preventDefault();
		show();
	});
	launcher.addEventListener('input', () => {
		const typed = launcher.value;
		launcher.value = '';
		show();
		field.value = typed;
		fit();
	});
	prompt.addEventListener('click', (e) => {
		if (!(e.target as Element).closest('a')) show();
	});

	// "/" anywhere opens it, unless you're already typing somewhere.
	document.addEventListener('keydown', (e) => {
		if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
		const t = e.target as HTMLElement;
		if (t.closest('input, textarea, select, [contenteditable="true"]')) return;
		e.preventDefault();
		show();
	});

	field.addEventListener('input', fit);
	field.addEventListener('keydown', (e) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			if (busy && !answering) return;
			// An empty line runs the faded suggestion: it's on screen, so it's what Enter seems to
			// mean. Never the gale, though: a stray Enter (after a typo, say) shouldn't set it off.
			const offered = suggestion();
			const value = field.value || (answering || offered === 'rustle' ? '' : offered);
			if (!value && !answering) return;
			field.value = '';
			fit();
			void run(value);
		} else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
			if (!history.length || answering) return;
			e.preventDefault();
			back = Math.max(0, Math.min(history.length, back + (e.key === 'ArrowUp' ? -1 : 1)));
			field.value = history[back] ?? '';
			fit();
			field.setSelectionRange(field.value.length, field.value.length);
		} else if (e.key === 'ArrowRight' && field.selectionStart === field.value.length) {
			if (accept()) e.preventDefault();
		} else if (e.key === 'Tab') {
			// Tab completes what you've typed. With nothing typed it moves on like any Tab, rather
			// than filling in the faded suggestion (Enter runs that already) (#18).
			const typed = field.value.trimStart();
			if (!typed || e.shiftKey) return;
			if (accept()) return e.preventDefault();
			const options = Object.keys(COMMANDS).filter((n) => n.startsWith(typed) && n !== typed);
			if (options.length !== 1) return;
			e.preventDefault();
			field.value = options[0] + (USAGE[options[0]] ? ' ' : '');
			fit();
		} else if (e.key === 'Escape') {
			e.stopPropagation();
			if (field.value) {
				field.value = '';
				fit();
			} else {
				hide();
				field.blur();
			}
		}
	});

	closer?.addEventListener('click', hide);
	drawer.querySelector<HTMLElement>('.term-path')!.textContent = here();
}
