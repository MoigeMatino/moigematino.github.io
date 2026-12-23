# CLAUDE.md

Rules for working on this site. Read before changing anything.

## What this is

Agatha Makori's personal site (Astro, static), live at https://moigematino.github.io. A change
goes live when it reaches `main`: `.github/workflows/deploy.yml` builds and publishes it.

## How changes are made

Issue first, then a pull request. Work through issues one at a time.

1. **An issue describes the change before any code**, in the repo's issues on GitHub: why it's
   needed, what's proposed, and a "Done when" checklist (`.github/ISSUE_TEMPLATE/change.md`).
   New ideas and bugs the owner raises get an issue first, even small ones.
   - Label `needs agatha` when it waits on the owner's wording or decision, and `blocked` when it
     waits on something outside the site (an API key, another project's maintainers).
   - Never put words or facts in the owner's mouth: anything about her is a draft until she
     approves it in the pull request.
2. **One branch per issue**, named after it (for example `issue-8-rustle-typos`), committed in
   small logical steps with clear messages, pushed, with a pull request into `main` on GitHub.
   The pull request says `Closes #n`, so merging it closes the issue.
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
