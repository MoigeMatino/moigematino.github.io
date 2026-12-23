# 17: Project cards that lead with the problem

Date: 2026-12-23. Status: in review (pull request).

## In plain words

The Projects page used to give each project a paragraph and a list of technologies. Now each card
says what the project does, then, in short labelled lines, the problem, what was done and how it
turned out. The open-source fixes read as small case studies: the problem, how it was found, the
fix, the outcome. Every status (merged, in review, deployed, building) matches what a reader would
find if they clicked through.

## Plan

Phase 1 of the owner's enhancement brief, items 4 and 5: give the featured project more weight,
present open-source contributions as Problem → Investigation → Fix → Outcome, and make the problem
and the contribution more prominent than the technology list. No fabricated results.

## What was done

- **Data** (`src/data/projects.ts`): each project has a `summary` (what it does) and optional
  `facts`, labelled lines shown like a command's output. `status` is now one of a fixed set:
  merged, in review, deployed, building, planned, archived.
- **Featured: tariff-rag**: problem, approach, checks, measured, shipped, status. The numbers are
  the repository's own: 267 transcript rows, 55 chunks, 8 retrieved, 169 tests, 67% against 40%
  top-3 retrieval on customer-worded questions, about 345 MB of 512.
- **Open source**: problem → found → fix → outcome, from each issue and pull request on GitHub.
- **Statuses** as small indicator lights: green for merged and deployed, orange for in review and
  building.
- **Page**: the facts in two columns (label, text), one column on phones; a thin accent rule
  beside the card being read (and always beside the featured one).

## Follow-up: a status on every project

The owner asked for a status on every project. The ones without one are earlier projects she plans
to revamp, so two statuses say exactly that:

- `REVAMP NEXT` (orange): Peak Performance, first in line after tariff-rag.
- `REVAMP PLANNED` (grey): the code review agent, the caching proxy, AfroBites, the algorithms
  collection and the live dashboard. The first version exists and is linked; the rework is queued.

"More projects" now opens with a line saying so: "Earlier work. Each first version is linked, and
each is getting a revamp, starting with Peak Performance."

## Facts checked, and two corrections

Everything was checked against GitHub and the live service before writing:

- **tariff-rag is deployed but can't answer yet.** Its `/health` reports `"claude_key": false`. A
  `LIVE` label would promise a working demo, so it's labelled `DEPLOYED`, and the card says
  answering switches on when the API key is added.
- **nats.py is still open**, so it stays `IN REVIEW`.
- **cairo-vm-go #354 was described wrongly** on the old page (and on the owner's CV): "implemented
  the BigInt3 type used in the VM's arithmetic, with tests". The pull request changed four files,
  none of them tests, and didn't create a type: it replaced code repeated across the
  elliptic-curve and signature hints with one helper that reads a BigInt3 from memory (+78 / −185
  lines), resolving issue #346. The card now says that. The CV line needs the same correction.
- The supabase-py issue carries the maintainers' `Security` label; the fix was merged on 14
  December 2026.

![Featured](images/17-featured.png)
![Open source](images/17-open-source.png)

## Learnings

1. **Read the diff, not the summary.** A one-line PR description ("resolve BigInt3 structure") had
   grown into a bigger claim; the changed files settled it in seconds.
2. **A status is a promise.** "Live demo" means it answers; until it does, say what's true.

## Questions you could be asked

- **Why labelled lines instead of paragraphs?** A recruiter scans: the labels let them find the
  problem and the outcome without reading everything.
- **How do you keep it accurate?** Every fact comes from the linked source; statuses are re-checked
  when anything changes (the nats.py label changes when it's merged).
