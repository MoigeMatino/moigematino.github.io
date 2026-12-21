# CLAUDE.md

Rules for working on this site. Read before changing anything.

## What this is

Agatha Makori's personal site (Astro, static), live at https://moigematino.github.io. A change
goes live when it reaches `main`: `.github/workflows/deploy.yml` builds and publishes it.

## How changes are made

- Every change goes on its own branch (for example `article-fee-watch`), committed in small
  logical steps with clear messages, pushed, with a pull request into `main` on GitHub.
- The `build` check must pass. The owner reviews and merges; merging is what publishes. Do not
  merge pull requests or push to `main` directly (`main` is protected).
- No Claude attribution in commits or pull requests (no Co-Authored-By or "Generated with"
  lines). Commits use the owner's GitHub private address, never a work or personal email.
- Articles marked `draft: true` stay off the published site; publishing one is its own pull
  request.
- Document each piece of work in `docs/build-log/`: opens with "In plain words", ends with
  "Questions you could be asked".
- Do not add dependencies without asking first.

## Commands

- `npm run dev`: local site, drafts included.
- `npm run build` then `npx astro preview`: exactly what will be published (drafts hidden).
