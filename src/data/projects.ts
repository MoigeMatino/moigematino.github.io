// The Projects page reads from this list. Add a project by adding an entry; order is display order.

export type Link = { label: string; href: string };

export type Project = {
	name: string;
	summary: string;
	stack: string[];
	links: Link[];
	status?: string;
};

export type Group = { title: string; intro?: string; projects: Project[] };

const GH = 'https://github.com/MoigeMatino';

export const groups: Group[] = [
	{
		title: 'Featured',
		projects: [
			{
				name: 'Tariff guide assistant',
				summary:
					"Ask about any NCBA Bank Kenya fee and get the exact figure, with the line of the bank's guide it came from, or a plain \"the guide doesn't cover this\". Every amount is checked against its source before you see it, and an automated test set measures how often it's right.",
				stack: ['Python', 'FastAPI', 'Claude', 'RAG', 'Docker'],
				links: [
					{ label: 'Article', href: '/blog/teach-an-ai-to-say-i-dont-know/' },
					{ label: 'Live demo', href: 'https://tariff-rag.onrender.com' },
					{ label: 'Source', href: `${GH}/tariff-rag` },
				],
			},
		],
	},
	{
		title: 'Bug fixes',
		intro: 'Bugs I found, reported and fixed in libraries other people depend on.',
		projects: [
			{
				name: 'supabase-py: a filter that hit the wrong rows',
				summary:
					'The Supabase Python client dropped leading spaces from values in in() filters, so a negated filter on an update or delete could hit the rows the caller meant to leave alone. I reproduced it against a live PostgREST, fixed it and added regression tests. The maintainers merged it and labelled it a security fix.',
				stack: ['Python', 'PostgREST'],
				status: 'Merged',
				links: [
					{ label: 'Pull request', href: 'https://github.com/supabase/supabase-py/pull/2236' },
					{ label: 'Issue', href: 'https://github.com/supabase/supabase-py/issues/2235' },
				],
			},
			{
				name: 'nats.py: test servers left running',
				summary:
					"The NATS Python client's test helper left nats-server processes running, holding their ports, when startup timed out or was cancelled. I fixed it and added tests for timeouts and cancellation, for single servers and clusters.",
				stack: ['Python', 'asyncio'],
				status: 'In review',
				links: [
					{ label: 'Pull request', href: 'https://github.com/nats-io/nats.py/pull/1163' },
					{ label: 'Issue', href: 'https://github.com/nats-io/nats.py/issues/1162' },
				],
			},
		],
	},
	{
		title: 'Contributions',
		intro: 'Features and improvements merged into other people\'s projects.',
		projects: [
			{
				name: 'cairo-vm-go: three changes to a virtual machine in Go',
				summary:
					"Nethermind's virtual machine for the Cairo language, written in Go. I implemented the BigInt3 type used in the VM's arithmetic, with tests; moved GetConsecutiveValues into the memory package to tighten that package's public surface; and improved method naming and documentation for contributors. All three went through public review and were merged.",
				stack: ['Go'],
				status: 'Merged',
				links: [
					{ label: 'PR #354', href: 'https://github.com/NethermindEth/cairo-vm-go/pull/354' },
					{ label: 'PR #396', href: 'https://github.com/NethermindEth/cairo-vm-go/pull/396' },
					{ label: 'PR #421', href: 'https://github.com/NethermindEth/cairo-vm-go/pull/421' },
				],
			},
		],
	},
	{
		title: 'More projects',
		projects: [
			{
				name: 'Claude code review agent',
				summary:
					'An agent that reads a codebase and writes a structured code review, the way a senior engineer approaches a pull request. Built on the Claude Agent SDK, with clear limits on what it may touch.',
				stack: ['TypeScript', 'Claude Agent SDK'],
				links: [{ label: 'Source', href: `${GH}/claude-code-review-agent` }],
			},
			{
				name: 'Peak Performance',
				summary:
					'Sixty-second daily check-ins that turn into insights tied to your own baseline, for people working under pressure. I was the sole developer: design, backend, front end and deployment.',
				stack: ['FastAPI', 'HTMX', 'Alpine.js', 'Postgres', 'Docker'],
				status: 'Improvements in progress',
				links: [],
			},
			{
				name: 'PulseCheck',
				summary:
					'Uptime and SSL certificate monitoring for websites, with alerts by email, SMS and Slack.',
				stack: ['Python'],
				status: 'Under development',
				links: [{ label: 'Source', href: `${GH}/pulse-check` }],
			},
			{
				name: 'AfroBites',
				summary:
					'An API for discovering, sharing and buying African recipes, where chefs can sell their own, with filters for dietary needs and nutrition.',
				stack: ['PHP', 'Laravel'],
				links: [{ label: 'Source', href: `${GH}/afro-bites` }],
			},
			{
				name: 'Caching proxy server',
				summary:
					'A Python command-line tool that starts a caching HTTP proxy: it forwards requests to the origin server, and answers repeat requests from a Redis cache instead of asking the origin again.',
				stack: ['Python', 'Redis', 'HTTP'],
				links: [{ label: 'Source', href: `${GH}/caching-proxy-server` }],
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
	{
		title: 'In progress',
		projects: [
			{
				name: 'Content scheduler',
				summary:
					'Write an article once and have it go out to this site, dev.to, Hashnode, LinkedIn and X on schedule, with Claude drafting the social posts and nothing published until I approve it.',
				stack: ['Python', 'GitHub Actions', 'Claude'],
				status: 'Planned',
				links: [],
			},
		],
	},
];
