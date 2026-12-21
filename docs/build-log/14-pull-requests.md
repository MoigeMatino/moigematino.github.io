# 14: Changes go through pull requests

Date: 2026-12-21. Status: in review (this change is itself the first pull request).

## In plain words

Until now, every change saved to the site's `main` branch went live straight away. Now each change
is proposed first as a pull request. GitHub checks that the site still builds, the owner looks it
over, and only when she merges it does it go live. It's the same way tariff-rag is run.

## Plan

1. Build the site for every pull request, so a broken change is caught before merging.
2. Deploy only from `main`.
3. Protect `main`: changes only through a pull request whose build passed.
4. Write the rules down (`CLAUDE.md`, README) so every future change follows them.

## What was done, and why

- **The workflow** (`deploy.yml`, now "Build and deploy") also runs on pull requests into
  `main`. For a pull request only the `build` job runs; `deploy` is skipped, so nothing goes live
  from a branch.
- **Separate lanes:** pull request builds have their own concurrency group, so they never queue
  behind or block a deploy.
- **Branch protection on `main`:** a pull request is required, the `build` check must pass, no
  force pushes or deleting `main`, and the rules apply to admins too: the point is that nothing,
  including the owner's own quick fixes, reaches the live site unreviewed. No approving review is
  required, because GitHub doesn't let you approve your own pull request.
- **`CLAUDE.md`** gives Claude the site's rules: branch per change, owner merges, no attribution,
  private commit email, drafts, build log.

## Learnings

1. **Merging is publishing.** With deploy-on-main, the review step is the pull request.
2. **A required check is what makes a pull request safe;** without it, a broken build can be merged
   and only fails after it's on `main` (the live site would stay on the old version, but `main`
   would be broken).

## Questions you could be asked

- **Isn't this overkill for a personal site?** It's one extra click per change, and it means the
  live site only ever changes when you've seen the change. It's also the habit employers look
  for.
- **What if I need an urgent fix?** Same path: branch, pull request, merge after the check (about
  a minute). Protection can be relaxed in the repository settings if ever needed.
