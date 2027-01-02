// The Projects page reads from this list. Add a project by adding an entry; order is display order.
//
// Every fact here should be checkable from the linked source: statuses match GitHub or the live
// service, and numbers come from the project's own README, tests or pull requests.

export type Link = { label: string; href: string };

/** The state a reader can check: a pull request's state on GitHub, or whether a service is up. */
export type Status =
	| 'merged'
	| 'in review'
	| 'deployed'
	| 'building'
	| 'revamping' // a first version exists, and it's being reworked now
	| 'revamp planned' // a first version exists; a rework is queued
	| 'planned'
	| 'archived';

/** A short recording shown on the card: the poster first, the video only when played. */
export type Video = { src: string; poster: string; caption: string; width: number; height: number };

export type Project = {
	name: string;
	/** One or two sentences: what it does, and for whom. */
	summary: string;
	/** Short labelled facts, shown like terminal output: the problem, the approach, the outcome. */
	facts?: Array<[label: string, text: string]>;
	stack: string[];
	links: Link[];
	status?: Status;
	video?: Video;
};

/** compact: a short list (name, summary, link), for earlier work kept for the record. */
export type Group = { title: string; intro?: string; compact?: boolean; projects: Project[] };

const GH = 'https://github.com/MoigeMatino';

export const groups: Group[] = [
	{
		title: 'Featured',
		projects: [
			{
				name: 'Tariff guide assistant',
				summary:
					"Ask about any NCBA Bank Kenya fee and get the exact figure, with the line of the bank's guide it came from, or a plain \"the guide doesn't cover this\".",
				facts: [
					[
						'problem',
						'Bank fee guides are dense tables. People misread them, and a chatbot will give a confident answer with no source. With money, a wrong figure that sounds right is worse than no answer.',
					],
					[
						'approach',
						'The guide is turned once into a checked transcript (267 rows) and 55 searchable chunks. For each question, the 8 closest chunks go to Claude, which must reply in a fixed shape that cites them.',
					],
					[
						'checks',
						'Plain code reads the reply before anyone sees it: every citation must be a chunk it was sent, and every amount must appear in a cited chunk. Anything that fails becomes "the guide doesn\'t cover this", never a guess.',
					],
					[
						'measured',
						"175 tests, with a fake Claude so tests never call the API. On customer-worded questions, vector search puts the right section in the top 3 for 67% against 40% for keyword search. A 30-question answer evaluation is built; it hasn't been run against Claude yet.",
					],
					['shipped', 'One Docker image on Render (about 345 MB of 512), with a rate limit and a daily spending cap.'],
					['status', 'Deployed on Render. Live answers switch on once the production API key is added; the answer evaluation runs then. Until then, the demo replays four answers through the real search and checks, with scripted answers, and says so.'],
				],
				stack: ['Python', 'FastAPI', 'Claude', 'RAG', 'Docker'],
				status: 'deployed',
				video: {
					src: '/videos/tariff-demo.mp4',
					poster: '/videos/tariff-demo.jpg',
					caption: '40 seconds from the demo: real search and checks; the answers are scripted until the API key is added.',
					width: 1280,
					height: 800,
				},
				links: [
					{ label: 'Article', href: '/blog/teach-an-ai-to-say-i-dont-know/' },
					{ label: 'Live demo', href: 'https://tariff-rag.onrender.com/?demo' },
					{ label: 'Source', href: `${GH}/tariff-rag` },
				],
			},
			{
				name: 'Second look',
				summary:
					'A second pair of eyes before you open a pull request, for developers without a senior engineer nearby: what to fix first and why, in plain words, on your own code.',
				facts: [
					[
						'problem',
						'Without a reviewer close by, the problems a senior engineer would catch (a query anyone can trick, a check the wrong way round) reach the pull request. AI review tools tend to hand back a long list of warnings with no sense of which matter.',
					],
					[
						'approach',
						'An agent with read-only tools and a guard on every call reviews what your branch changes and answers in a fixed shape: what could happen to a user, why, and a fix. A page walks you through each problem on your code, most urgent first, with the idea behind it.',
					],
					[
						'checks',
						'A benchmark of 15 bugs I planted on purpose, each proven by a test, in 3 small codebases plus 1 clean one. The answer key is kept where the agent can\'t read it, and the scoring rules were fixed before any run.',
					],
					[
						'measured',
						"311 tests, with a fake Claude so they never call the API. It hasn't reviewed code with the live model yet: that waits on API billing. Until then its own \"how far to trust me\" page says \"not measured yet\".",
					],
					[
						'shipped',
						'The public demo is a static page on Vercel that replays answers recorded from the real server, so it loads instantly, holds no key and reads nothing. Real reviews run on your own computer.',
					],
					['status', 'Public demo live. The benchmark runs once API billing is set up.'],
				],
				stack: ['Python', 'Claude Agent SDK', 'FastAPI', 'SQLite'],
				status: 'deployed',
				video: {
					src: '/videos/second-look-demo.mp4',
					poster: '/videos/second-look-demo.jpg',
					caption: 'One minute, recorded from the public demo: a scripted Claude, as the badge says.',
					width: 1280,
					height: 800,
				},
				links: [
					{ label: 'Live demo', href: 'https://a-second-look.vercel.app' },
					{ label: 'Source', href: `${GH}/second-look` },
				],
			},
			{
				name: 'PulseCheck',
				summary:
					'Watches your websites and their certificates, and tells you in one sentence whether anything needs you, by email or Slack when it does.',
				facts: [
					[
						'problem',
						'Sites go down and certificates expire unnoticed, but a monitor that alerts on every blip gets muted. The job is to be trusted, not loud.',
					],
					[
						'alerts',
						'Failed checks become one incident, open until the site has stayed up for 30 minutes, so a flapping site sends one "down" and one "back up", never ten. The price, chosen on purpose: "back up" arrives later. Each alert has a unique key in the database, so retries can\'t send it twice, and a sweep re-sends any alert lost between saving and queueing.',
					],
					[
						'checks',
						'A slow answer isn\'t an outage: timeouts are retried with exponential backoff and full jitter, so retries spread out instead of arriving together, and only then is the site marked down. Certificates are checked daily and as soon as a site is added.',
					],
					[
						'safety',
						'Every address a site\'s name resolves to must be public, checked again before every request, redirects included, so the monitor can\'t be turned on the network it runs in. Every query is scoped to its user.',
					],
					[
						'AI',
						'An incident explainer (Claude Haiku) must cite the check evidence it was given: an answer that cites nothing, or anything else, is never shown, and "unknown" is an allowed answer. Its benchmark against a plain pattern-matching baseline runs once API billing is set up.',
					],
					[
						'shipped',
						'Live for $0. Render\'s free plan has no background worker, so a token-protected endpoint, called by a GitHub Actions schedule, starts the checks; the same code runs on Celery and Redis when there\'s budget.',
					],
					['status', 'Live. Next: two weeks of real checks, to measure false alarms and the time from outage to alert.'],
				],
				stack: ['Python', 'FastAPI', 'Postgres', 'Celery', 'Redis', 'Claude', 'JavaScript'],
				status: 'deployed',
				video: {
					src: '/videos/pulsecheck-demo.mp4',
					poster: '/videos/pulsecheck-demo.jpg',
					caption: '82 seconds, recorded from the demo\'s sample data: no real sites.',
					width: 1440,
					height: 900,
				},
				links: [
					{ label: 'Live app', href: 'https://pulsecheck-ytvr.onrender.com' },
					{ label: 'Source', href: `${GH}/pulse-check` },
				],
			},
		],
	},
	{
		// Production work (#13). Anonymised: no employer, product or vendor names, and the platform's
		// scale described loosely, as the platform's, so it can't be traced. Every claim confirmed by
		// Agatha (24 Dec 2026); there's nothing public to link, so these have no links.
		title: 'At work',
		intro:
			'Production work on a health-insurance platform that connects insurers with hospitals and clinics.',
		projects: [
			{
				name: 'Card-based insurance eligibility integration',
				summary:
					"When a member shows their insurance card at a hospital, the hospital needs to know right then whether they're covered. I built the platform's integration with the external network that answers that question.",
				facts: [
					[
						'built',
						'Both sides of it: the Python platform, and the Go orchestrator service that runs the eligibility sequence with the network. OAuth2 token flows to authenticate, eligibility checks, and claims.',
					],
					[
						'recorded',
						"More than 90 behaviours of the vendor's system that had never been written down: the responses, edge cases and quirks the integration has to handle.",
					],
				],
				stack: ['Python', 'Go', 'OAuth2'],
				links: [],
			},
			{
				name: 'Integration latency, down 25%',
				summary: "Cut end-to-end latency on the platform's external integrations by 25%.",
				facts: [
					['scale', 'A path that carries more than 150,000 transactions a day.'],
					['stakes', "At that volume, the saving is felt at every provider's front desk, many thousands of times a day."],
				],
				stack: ['Python'],
				links: [],
			},
			{
				name: '99.9% uptime',
				summary: 'Help keep the platform at 99.9% uptime: under nine hours of downtime a year.',
				facts: [
					['users', 'Tens of millions of members and more than 13,000 healthcare providers.'],
					['stakes', 'An outage can leave a patient at reception, waiting for care.'],
				],
				stack: ['Python'],
				links: [],
			},
		],
	},
	{
		title: 'Open source',
		intro: 'Bugs I found, reported and fixed in libraries other people depend on.',
		projects: [
			{
				name: 'supabase-py: a filter that hit the wrong rows',
				summary: 'The Supabase Python client, used to query Postgres through PostgREST.',
				facts: [
					[
						'problem',
						'in_() sent a value with a leading space unquoted, and PostgREST trims it, so [" a"] matched "a". In a negated filter on an update or delete, that hits the rows the caller meant to keep.',
					],
					[
						'found',
						'Reproduced it against a live PostgREST 14.1 with a three-row table, and traced it to in_() using a different quoting function from array filters, one that ignores whitespace.',
					],
					[
						'fix',
						'Quote values with whitespace at either end, as array filters already did; everything else is escaped exactly as before. Regression tests for in_ and not_.in_ on a delete, sync and async.',
					],
					['outcome', 'Merged in December 2026. The maintainers labelled the issue a security bug.'],
				],
				stack: ['Python', 'PostgREST'],
				status: 'merged',
				links: [
					{ label: 'Issue', href: 'https://github.com/supabase/supabase-py/issues/2235' },
					{ label: 'Pull request', href: 'https://github.com/supabase/supabase-py/pull/2236' },
				],
			},
			{
				name: 'nats.py: test servers left running',
				summary: "The NATS Python client's helpers for starting nats-server in tests.",
				facts: [
					[
						'problem',
						"When startup timed out or was cancelled, run() and run_cluster() left nats-server processes running after Python exited, holding their ports. run_cluster()'s cleanup caught only Exception, so cancelling it left every node running.",
					],
					[
						'found',
						"Scripts that left processes behind on every run (3 of 3 for run(), 4 of 4 for a cluster), and the repo's own timeout test leaking one process each time.",
					],
					[
						'fix',
						'Kill and wait on the process whenever startup fails, including timeouts and cancellation, and shut down any cluster nodes already started. Exception types are unchanged for callers. Three new tests, all failing before the fix.',
					],
					['outcome', 'Merged, December 2026.'],
				],
				stack: ['Python', 'asyncio'],
				status: 'merged',
				links: [
					{ label: 'Issue', href: 'https://github.com/nats-io/nats.py/issues/1162' },
					{ label: 'Pull request', href: 'https://github.com/nats-io/nats.py/pull/1163' },
				],
			},
			{
				name: 'cairo-vm-go: tidying a virtual machine in Go',
				summary: "Nethermind's virtual machine for the Cairo language, written in Go.",
				facts: [
					[
						'problem',
						'The elliptic-curve and signature hints each repeated the same code to read a BigInt3 (three field elements in a row) from memory.',
					],
					['#354', 'One helper that reads a BigInt3 from memory, replacing the copies: 78 lines added, 185 removed.'],
					[
						'#396',
						'Moved GetConsecutiveValues from the hint package into the memory package, as issue #384 proposed, and updated its callers.',
					],
					['#421', 'Updated the documentation for the renamed GetConsecutiveMemoryValues.'],
					['outcome', 'All three merged, May and June 2024.'],
				],
				stack: ['Go'],
				status: 'merged',
				links: [
					{ label: 'PR #354', href: 'https://github.com/NethermindEth/cairo-vm-go/pull/354' },
					{ label: 'PR #396', href: 'https://github.com/NethermindEth/cairo-vm-go/pull/396' },
					{ label: 'PR #421', href: 'https://github.com/NethermindEth/cairo-vm-go/pull/421' },
				],
			},
		],
	},
	{
		title: 'In progress',
		projects: [
			{
				name: 'Content scheduler',
				summary:
					'Write an article once and have it go out to this site, dev.to, Hashnode, LinkedIn and X on schedule, with Claude drafting the social posts and nothing published until I approve it.',
				stack: ['Python', 'GitHub Actions', 'Claude'],
				status: 'planned',
				links: [],
			},
		],
	},
	{
		title: 'More projects',
		projects: [
			{
				name: 'Caching proxy server',
				summary:
					'Repeat requests to a slow origin cost time. This command-line proxy forwards requests to the origin and answers repeats from a Redis cache instead.',
				stack: ['Python', 'Redis', 'HTTP'],
				links: [{ label: 'Source', href: `${GH}/caching-proxy-server` }],
			},
		],
	},
	{
		// Shown as a compact list (#67): first versions, kept for the record, not the headline.
		title: 'Earlier work',
		compact: true,
		projects: [
			{
				name: 'Peak Performance',
				summary:
					'Built for people working under pressure, the project uses 60-second daily check-ins to surface insights based on each person\'s individual baseline. I contributed across the design, frontend, backend, and deployment, working alongside a collaborator. The repository is private.',
				stack: ['FastAPI', 'HTMX', 'Alpine.js', 'Postgres', 'Docker'],
				links: [],
			},
			{
				name: 'AfroBites',
				summary:
					'An API for discovering, sharing and buying African recipes, where chefs can sell their own, with filters for dietary needs and nutrition.',
				stack: ['PHP', 'Laravel'],
				links: [{ label: 'Source', href: `${GH}/afro-bites` }],
			},
			{
				name: 'Data structures and algorithms in Python',
				summary:
					'Problems and worked solutions in Python, adapted from the Structy course, as a study resource for anyone building problem-solving skills.',
				stack: ['Python'],
				links: [{ label: 'Source', href: `${GH}/data-structures-algorithms-python` }],
			},
			{
				name: 'Live dashboard with Postgres and WebSockets',
				summary:
					"Database changes pushed to the browser as they happen, using Postgres's LISTEN/NOTIFY, FastAPI and WebSockets. Built following a TestDriven.io tutorial.",
				stack: ['FastAPI', 'Postgres', 'WebSockets'],
				links: [{ label: 'Source', href: `${GH}/fastapi-websockets-dashboard` }],
			},
		],
	},
];
